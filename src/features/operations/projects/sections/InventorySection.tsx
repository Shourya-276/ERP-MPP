import { useState } from 'react';
import { cn } from '@/lib/utils';
import type { ProjectTypeOption } from '@/features/operations/projects/types';
import type { ScaleStructureState, SeriesRow } from '@/features/operations/projects/scaleStructureTypes';
import {
  createDefaultInventoryFloors,
  type InventoryCardTone,
  type InventoryFloor,
  type InventoryState,
} from '@/features/operations/projects/inventoryTypes';
import InventoryFloorRow from './InventoryFloorRow';
import SelectSeriesModal from './SelectSeriesModal';

interface InventorySectionProps {
  projectType: ProjectTypeOption;
  scaleStructure: ScaleStructureState;
  state: InventoryState;
  onChangeState: (next: InventoryState) => void;
}

const TONES: InventoryCardTone[] = ['green', 'red', 'yellow', 'gray'];

const InventorySection = ({
  projectType,
  scaleStructure,
  state,
  onChangeState,
}: InventorySectionProps) => {
  const [targetFloorId, setTargetFloorId] = useState<string | null>(null);

  const activeTower =
    scaleStructure.towers.find((t) => t.id === state.activeTowerId) ??
    scaleStructure.towers[0];

  const wings =
    projectType === 'Standalone'
      ? [scaleStructure.standaloneWing]
      : projectType === 'Township'
        ? activeTower?.wings ?? []
        : scaleStructure.towers[0]?.wings ?? [];

  const activeWing =
    wings.find((w) => w.id === state.activeWingId) ?? wings[0];
  const wingKey = activeWing?.id ?? 'default';

  const floors: InventoryFloor[] =
    state.floorsByWing[wingKey] ?? createDefaultInventoryFloors();

  const updateFloors = (nextFloors: InventoryFloor[]) => {
    onChangeState({
      ...state,
      floorsByWing: {
        ...state.floorsByWing,
        [wingKey]: nextFloors,
      },
    });
  };

  const handleSelectSeries = (series: SeriesRow, index: number) => {
    if (!targetFloorId) return;
    const tone = TONES[index % TONES.length];
    updateFloors(
      floors.map((floor) =>
        floor.id === targetFloorId
          ? {
            ...floor,
            cards: [
              ...floor.cards,
              {
                id: `card-${Date.now()}`,
                title: `Series ${index + 1}`,
                unitCode: `U-${floor.cards.length + 1}`,
                config: series.configuration || '2BHK',
                carpetArea: `${series.carpetArea || '0'} sq ft`,
                unitsPerFloor: 1,
                tone,
              },
            ],
          }
          : floor
      )
    );
  };

  const handleRemoveCard = (floorId: string, cardId: string) => {
    updateFloors(
      floors.map((floor) =>
        floor.id === floorId
          ? { ...floor, cards: floor.cards.filter((c) => c.id !== cardId) }
          : floor
      )
    );
  };

  return (
    <div className="space-y-5">
      {projectType === 'Township' && (
        <div className="space-y-2">
          <p className="text-xs font-bold text-gray-700">Tower Selection</p>
          <div className="flex flex-wrap items-center gap-2">
            {scaleStructure.towers.map((tower) => {
              const isActive = tower.id === activeTower.id;
              return (
                <button
                  key={tower.id}
                  type="button"
                  onClick={() =>
                    onChangeState({
                      ...state,
                      activeTowerId: tower.id,
                      activeWingId: tower.wings[0]?.id ?? '',
                    })
                  }
                  className={cn(
                    'px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors text-left',
                    isActive
                      ? 'bg-[#60337C] text-white border-[#60337C]'
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                  )}
                >
                  <div>{tower.name}</div>
                  <div
                    className={cn(
                      'text-[10px]',
                      isActive ? 'text-purple-200' : 'text-gray-400'
                    )}
                  >
                    120 Units
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {projectType !== 'Standalone' && wings.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-bold text-gray-700">Wing Selection</p>
          <div className="flex flex-wrap items-center gap-2">
            {wings.map((wing, idx) => {
              const isActive = wing.id === activeWing?.id;
              return (
                <button
                  key={wing.id}
                  type="button"
                  onClick={() =>
                    onChangeState({ ...state, activeWingId: wing.id })
                  }
                  className={cn(
                    'px-3 py-1 rounded-md text-xs font-semibold border transition-colors',
                    isActive
                      ? 'bg-[#FFF7CE] border-[#E6D690] text-[#5C3D00]'
                      : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                  )}
                >
                  {wing.name || `Wing ${idx + 1}`}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-3">
        <div>
          <h3 className="text-sm font-bold text-[#1a1a1a]">
            Floor &amp; Series Configuration
          </h3>
          <p className="text-[11px] text-gray-500">
            Manage unit series templates across floors
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left min-w-[680px]">
            <thead>
              <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-600">
                <th className="py-2 pr-4">Floor</th>
                <th className="py-2">Series Configuration</th>
              </tr>
            </thead>
            <tbody>
              {floors.map((floor) => (
                <InventoryFloorRow
                  key={floor.id}
                  floor={floor}
                  onOpenAddSeries={(floorId) => setTargetFloorId(floorId)}
                  onRemoveCard={handleRemoveCard}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <SelectSeriesModal
        open={targetFloorId !== null}
        onOpenChange={(open) => {
          if (!open) setTargetFloorId(null);
        }}
        seriesList={scaleStructure.series}
        onSelectSeries={handleSelectSeries}
      />
    </div>
  );
};

export default InventorySection;

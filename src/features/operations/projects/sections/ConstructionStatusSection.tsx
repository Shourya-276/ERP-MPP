import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ProjectTypeOption } from '@/features/operations/projects/types';
import type { ScaleStructureState } from '@/features/operations/projects/scaleStructureTypes';
import {
  CONSTRUCTION_STATUS_OPTIONS,
  createDefaultWingConstruction,
  type ConstructionStatusOption,
  type ConstructionStatusState,
  type FloorProgressRow,
  type WingConstructionState,
} from '@/features/operations/projects/constructionStatusTypes';
import FloorProgressTrackerTable from './FloorProgressTrackerTable';

interface ConstructionStatusSectionProps {
  projectType: ProjectTypeOption;
  scaleStructure: ScaleStructureState;
  state: ConstructionStatusState;
  onChangeState: (next: ConstructionStatusState) => void;
}

const ConstructionStatusSection = ({
  projectType,
  scaleStructure,
  state,
  onChangeState,
}: ConstructionStatusSectionProps) => {
  const [openWingIds, setOpenWingIds] = useState<string[]>(() => {
    const firstTower = scaleStructure.towers[0];
    return firstTower?.wings[1] ? [firstTower.wings[1].id] : [];
  });

  const activeTower =
    scaleStructure.towers.find((t) => t.id === state.activeTowerId) ??
    scaleStructure.towers[0];

  const wings =
    projectType === 'Standalone'
      ? [scaleStructure.standaloneWing]
      : projectType === 'Township'
        ? activeTower?.wings ?? []
        : scaleStructure.towers[0]?.wings ?? [];

  const getWingState = (wingId: string, idx: number): WingConstructionState =>
    state.wingStates[wingId] ??
    createDefaultWingConstruction(
      idx === 0 && projectType !== 'Standalone'
        ? 'Near Possession'
        : 'Under Construction'
    );

  const updateWingState = (
    wingId: string,
    idx: number,
    updater: (prev: WingConstructionState) => WingConstructionState
  ) => {
    const current = getWingState(wingId, idx);
    onChangeState({
      ...state,
      wingStates: {
        ...state.wingStates,
        [wingId]: updater(current),
      },
    });
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-4">
      <div className="pb-3 border-b border-gray-100">
        <h3 className="text-sm font-bold text-[#1a1a1a]">
          Construction Update ({projectType})
        </h3>
        <p className="text-[11px] text-gray-500">
          Update the status of your tower&apos;s construction
        </p>
      </div>

      {projectType === 'Township' && (
        <div className="flex flex-wrap items-center gap-2">
          {scaleStructure.towers.map((tower) => {
            const isActive = tower.id === activeTower.id;
            return (
              <button
                key={tower.id}
                type="button"
                onClick={() =>
                  onChangeState({ ...state, activeTowerId: tower.id })
                }
                className={cn(
                  'px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors',
                  isActive
                    ? 'bg-[#60337C] text-white border-[#60337C]'
                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                )}
              >
                {tower.name}
              </button>
            );
          })}
        </div>
      )}

      <div className="space-y-3">
        {wings.map((wing, idx) => {
          const isOpen =
            projectType === 'Standalone' || openWingIds.includes(wing.id);
          const wingState = getWingState(wing.id, idx);
          const avgProgress =
            wingState.rows.length === 0
              ? 0
              : Math.round(
                wingState.rows.reduce((sum, r) => sum + r.completion, 0) /
                wingState.rows.length
              );
          const latestStage =
            wingState.rows.find((r) => r.stage)?.stage || 'Excavation';

          return (
            <div
              key={wing.id}
              className="border border-gray-200 rounded-xl overflow-hidden"
            >
              <div
                onClick={() =>
                  setOpenWingIds((prev) =>
                    prev.includes(wing.id)
                      ? prev.filter((id) => id !== wing.id)
                      : [...prev, wing.id]
                  )
                }
                className="px-4 py-2.5 bg-[#FFF7CE] flex flex-wrap items-center justify-between gap-3 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-[#5C3D00]">
                    {projectType === 'Standalone'
                      ? 'Building'
                      : `Wing ${idx + 1}`}
                  </span>
                  <select
                    aria-label="Construction Status"
                    value={wingState.status}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) =>
                      updateWingState(wing.id, idx, (prev) => ({
                        ...prev,
                        status: e.target.value as ConstructionStatusOption,
                      }))
                    }
                    className="h-7 px-2.5 rounded-md border border-gray-200 bg-white text-xs text-gray-800"
                  >
                    {CONSTRUCTION_STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {projectType !== 'Standalone' &&
                  (isOpen ? (
                    <ChevronUp className="w-4 h-4 text-gray-600" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-600" />
                  ))}
              </div>

              {!isOpen && (
                <div className="px-4 py-3 bg-white space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-gray-500">
                    <span>Overall Progress</span>
                    <span>Current Stage: {latestStage}</span>
                  </div>
                  <div className="h-2 bg-[#EDE3F5] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#60337C] rounded-full transition-all"
                      style={{ width: `${avgProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {isOpen && (
                <FloorProgressTrackerTable
                  rows={wingState.rows}
                  onAddRow={() =>
                    updateWingState(wing.id, idx, (prev) => ({
                      ...prev,
                      rows: [
                        ...prev.rows,
                        {
                          id: `floor-${Date.now()}`,
                          floorRange: '',
                          stage: '',
                          completion: 0,
                          lastUpdated: '',
                          notes: '',
                        },
                      ],
                    }))
                  }
                  onUpdateRow={(rowId, key, value) =>
                    updateWingState(wing.id, idx, (prev) => ({
                      ...prev,
                      rows: prev.rows.map((r: FloorProgressRow) =>
                        r.id === rowId ? { ...r, [key]: value } : r
                      ),
                    }))
                  }
                  onRemoveRow={(rowId) =>
                    updateWingState(wing.id, idx, (prev) => ({
                      ...prev,
                      rows: prev.rows.filter((r) => r.id !== rowId),
                    }))
                  }
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ConstructionStatusSection;

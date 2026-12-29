import { useState } from 'react';
import { ChevronDown, ChevronUp, Pencil, Plus, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ProjectTypeOption } from '@/features/operations/projects/types';
import {
  createEmptySeriesRow,
  createEmptyWing,
  flattenAllWingSeries,
  type ScaleStructureState,
  type SeriesRow,
  type WingConfig,
} from '@/features/operations/projects/scaleStructureTypes';
import TowerModal from './TowerModal';
import WingFormFields from './WingFormFields';
import SeriesPlanTable from './SeriesPlanTable';

interface ScaleStructureSectionProps {
  projectType: ProjectTypeOption;
  state: ScaleStructureState;
  onChangeState: (next: ScaleStructureState) => void;
}

const ScaleStructureSection = ({
  projectType,
  state,
  onChangeState,
}: ScaleStructureSectionProps) => {
  const [openWingIds, setOpenWingIds] = useState<string[]>(() => {
    const firstTower = state.towers[0];
    return firstTower?.wings[1] ? [firstTower.wings[1].id] : [];
  });
  const [towerModalOpen, setTowerModalOpen] = useState(false);
  const [towerModalMode, setTowerModalMode] = useState<'add' | 'edit'>('add');

  const activeTower =
    state.towers.find((t) => t.id === state.activeTowerId) ?? state.towers[0];

  const wings =
    projectType === 'Township'
      ? activeTower?.wings ?? []
      : state.towers[0]?.wings ?? [];

  const toggleWing = (wingId: string) => {
    setOpenWingIds((prev) =>
      prev.includes(wingId)
        ? prev.filter((id) => id !== wingId)
        : [...prev, wingId]
    );
  };

  const handleAddWing = () => {
    const newWing = createEmptyWing(`Wing ${wings.length + 1}`);
    const targetTowerId =
      projectType === 'Township' ? activeTower?.id : state.towers[0]?.id;
    if (!targetTowerId) return;
    onChangeState({
      ...state,
      towers: state.towers.map((t) =>
        t.id === targetTowerId ? { ...t, wings: [...t.wings, newWing] } : t
      ),
    });
    setOpenWingIds((prev) => [...prev, newWing.id]);
  };

  const handleRemoveWing = (wingId: string) => {
    const targetTowerId =
      projectType === 'Township' ? activeTower?.id : state.towers[0]?.id;
    if (!targetTowerId) return;
    onChangeState({
      ...state,
      towers: state.towers.map((t) =>
        t.id === targetTowerId
          ? { ...t, wings: t.wings.filter((w) => w.id !== wingId) }
          : t
      ),
    });
  };

  const handleUpdateWing = (
    wingId: string,
    key: keyof WingConfig,
    value: string | boolean
  ) => {
    const targetTowerId =
      projectType === 'Township' ? activeTower?.id : state.towers[0]?.id;
    if (!targetTowerId) return;
    onChangeState({
      ...state,
      towers: state.towers.map((t) =>
        t.id === targetTowerId
          ? {
            ...t,
            wings: t.wings.map((w) =>
              w.id === wingId ? { ...w, [key]: value } : w
            ),
          }
          : t
      ),
    });
  };

  const updateWingSeries = (
    wingId: string,
    updater: (series: SeriesRow[]) => SeriesRow[]
  ) => {
    const targetTowerId =
      projectType === 'Township' ? activeTower?.id : state.towers[0]?.id;
    if (!targetTowerId) return;

    const nextTowers = state.towers.map((t) =>
      t.id === targetTowerId
        ? {
          ...t,
          wings: t.wings.map((w) =>
            w.id === wingId ? { ...w, series: updater(w.series) } : w
          ),
        }
        : t
    );

    onChangeState({
      ...state,
      towers: nextTowers,
      series: flattenAllWingSeries(nextTowers, state.standaloneWing, false),
    });
  };

  const updateStandaloneSeries = (updater: (series: SeriesRow[]) => SeriesRow[]) => {
    const nextStandalone: WingConfig = {
      ...state.standaloneWing,
      series: updater(state.standaloneWing.series),
    };
    onChangeState({
      ...state,
      standaloneWing: nextStandalone,
      series: flattenAllWingSeries(state.towers, nextStandalone, true),
    });
  };

  const handleSaveTower = (name: string, reraNumber: string) => {
    if (towerModalMode === 'add') {
      const id = `tower-${Date.now()}`;
      onChangeState({
        ...state,
        towers: [...state.towers, { id, name, reraNumber, wings: [] }],
        activeTowerId: id,
      });
      return;
    }
    onChangeState({
      ...state,
      towers: state.towers.map((t) =>
        t.id === activeTower?.id ? { ...t, name, reraNumber } : t
      ),
    });
  };

  const handleDeleteTower = () => {
    if (!activeTower) return;
    const remainingTowers = state.towers.filter((t) => t.id !== activeTower.id);
    onChangeState({
      ...state,
      towers: remainingTowers,
      activeTowerId: remainingTowers[0]?.id ?? '',
    });
  };

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-gray-100">
          <div>
            <h3 className="text-sm font-bold text-[#1a1a1a]">
              A) Tower/Wing/Standalone Configuration Plan
            </h3>
            <p className="text-[11px] text-gray-500">
              Add and manage details for each tower/wing/building in this project
            </p>
          </div>
          {projectType === 'Township' && (
            <button
              type="button"
              onClick={() => {
                setTowerModalMode('add');
                setTowerModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#60337C] text-white text-xs font-semibold hover:bg-[#60337C]"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Tower</span>
            </button>
          )}
          {projectType === 'Complex' && (
            <button
              type="button"
              onClick={handleAddWing}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#60337C] text-white text-xs font-semibold hover:bg-[#60337C]"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Wing</span>
            </button>
          )}
        </div>

        {projectType === 'Township' && (
          <>
            <p className="text-xs font-semibold text-gray-600">
              <span className="font-bold text-gray-900">Township</span> &gt;{' '}
              {state.towers.length} Towers Added
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-gray-100">
              <div className="flex flex-wrap items-center gap-2">
                {state.towers.map((tower) => {
                  const isActive = tower.id === activeTower?.id;
                  return (
                    <button
                      key={tower.id}
                      type="button"
                      onClick={() =>
                        onChangeState({ ...state, activeTowerId: tower.id })
                      }
                      className={cn(
                        'inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold border transition-colors',
                        isActive
                          ? 'bg-[#60337C] text-white border-[#60337C]'
                          : 'bg-white text-gray-800 border-gray-200 hover:bg-gray-50'
                      )}
                    >
                      <span>{tower.name}</span>
                      {isActive && (
                        <Pencil
                          className="w-3 h-3"
                          onClick={(e) => {
                            e.stopPropagation();
                            setTowerModalMode('edit');
                            setTowerModalOpen(true);
                          }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={handleAddWing}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E2D2F0] bg-[#F5EFFB] text-[#60337C] text-xs font-semibold hover:bg-[#EDE3F5]"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Wing</span>
              </button>
            </div>
          </>
        )}

        {projectType === 'Complex' && (
          <p className="text-xs font-semibold text-gray-600">
            <span className="font-bold text-gray-900">Complex</span> &gt;{' '}
            {wings.length} Wings Added
          </p>
        )}

        {projectType === 'Standalone' ? (
          <div className="space-y-2 border border-gray-200 rounded-xl p-4 bg-white">
            <p className="text-xs font-bold text-gray-900">
              Standalone Building
            </p>
            <WingFormFields
              wing={state.standaloneWing}
              nameLabel="Name of Building"
              onChange={(key, value) =>
                onChangeState({
                  ...state,
                  standaloneWing: { ...state.standaloneWing, [key]: value },
                })
              }
            />
            <SeriesPlanTable
              title="Series Plan"
              maxFloors={Number(state.standaloneWing.floors) || 0}
              series={state.standaloneWing.series}
              onAddSeries={() => {
                const newRow = createEmptySeriesRow();
                updateStandaloneSeries((prev) => [...prev, newRow]);
                return newRow.id;
              }}
              onUpdateSeries={(id, patch) =>
                updateStandaloneSeries((prev) =>
                  prev.map((row) => (row.id === id ? { ...row, ...patch } : row))
                )
              }
              onRemoveSeries={(id) =>
                updateStandaloneSeries((prev) =>
                  prev.filter((row) => row.id !== id)
                )
              }
            />
          </div>
        ) : (
          <div className="space-y-3">
            {wings.length === 0 ? (
              <p className="text-xs text-gray-500 py-4 text-center border border-dashed border-gray-200 rounded-lg">
                No wings added yet. Click + Add Wing to configure one.
              </p>
            ) : (
              wings.map((wing, idx) => {
                const isOpen = openWingIds.includes(wing.id);
                return (
                  <div
                    key={wing.id}
                    className="border border-[#F3E5AB] rounded-xl overflow-hidden bg-white"
                  >
                    <div
                      onClick={() => toggleWing(wing.id)}
                      className="px-4 py-3 bg-[#FFF7CE] flex items-center justify-between cursor-pointer"
                    >
                      <span className="text-xs font-bold text-[#5C3D00]">
                        {wing.name?.trim() || `Wing ${idx + 1}`}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label={`Delete Wing ${idx + 1}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveWing(wing.id);
                          }}
                          className="p-1 rounded text-red-500 hover:bg-red-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-[#5C3D00]" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#5C3D00]" />
                        )}
                      </div>
                    </div>
                    {isOpen && (
                      <div className="p-4 space-y-4">
                        <WingFormFields
                          wing={wing}
                          nameLabel="Name of Wing"
                          onChange={(key, value) =>
                            handleUpdateWing(wing.id, key, value)
                          }
                        />
                        <SeriesPlanTable
                          title="Series Plan"
                          maxFloors={Number(wing.floors) || 0}
                          series={wing.series}
                          onAddSeries={() => {
                            const newRow = createEmptySeriesRow();
                            updateWingSeries(wing.id, (prev) => [...prev, newRow]);
                            return newRow.id;
                          }}
                          onUpdateSeries={(id, patch) =>
                            updateWingSeries(wing.id, (prev) =>
                              prev.map((row) =>
                                row.id === id ? { ...row, ...patch } : row
                              )
                            )
                          }
                          onRemoveSeries={(id) =>
                            updateWingSeries(wing.id, (prev) =>
                              prev.filter((row) => row.id !== id)
                            )
                          }
                        />
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

      <TowerModal
        open={towerModalOpen}
        onOpenChange={setTowerModalOpen}
        mode={towerModalMode}
        initialName={towerModalMode === 'edit' ? activeTower?.name : ''}
        initialRera={towerModalMode === 'edit' ? activeTower?.reraNumber : ''}
        onSave={handleSaveTower}
        onDelete={towerModalMode === 'edit' ? handleDeleteTower : undefined}
      />
    </div>
  );
};

export default ScaleStructureSection;

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ProjectTypeOption } from '@/features/operations/projects/types';
import type { ScaleStructureState } from '@/features/operations/projects/scaleStructureTypes';
import {
  createDefaultWingParking,
  type ParkingAmenitiesState,
  type ParkingCategoryConfig,
  type WingParkingConfig,
} from '@/features/operations/projects/parkingAmenitiesTypes';
import ParkingCategoryRow from './ParkingCategoryRow';
import AddParkingTypeModal from './AddParkingTypeModal';
import AmenitiesCard from './AmenitiesCard';

interface ParkingAmenitiesSectionProps {
  projectType: ProjectTypeOption;
  scaleStructure: ScaleStructureState;
  state: ParkingAmenitiesState;
  onChangeState: (next: ParkingAmenitiesState) => void;
}

const ParkingAmenitiesSection = ({
  projectType,
  scaleStructure,
  state,
  onChangeState,
}: ParkingAmenitiesSectionProps) => {
  const [openWingIds, setOpenWingIds] = useState<string[]>(() => {
    const firstWing = scaleStructure.towers[0]?.wings[1];
    return firstWing ? [firstWing.id] : [];
  });
  const [addTypeOpen, setAddTypeOpen] = useState(false);

  const activeTower =
    scaleStructure.towers.find((t) => t.id === state.activeTowerId) ??
    scaleStructure.towers[0];

  const wings =
    projectType === 'Standalone'
      ? [scaleStructure.standaloneWing]
      : projectType === 'Township'
        ? activeTower?.wings ?? []
        : scaleStructure.towers[0]?.wings ?? [];

  const getWingParking = (wingId: string): WingParkingConfig =>
    state.wingParkings[wingId] ?? createDefaultWingParking();

  const updateCategory = (
    wingId: string,
    category: 'regular' | 'premium',
    updater: (prev: ParkingCategoryConfig) => ParkingCategoryConfig
  ) => {
    const current = getWingParking(wingId);
    onChangeState({
      ...state,
      wingParkings: {
        ...state.wingParkings,
        [wingId]: {
          ...current,
          [category]: updater(current[category]),
        },
      },
    });
  };

  const toggleTypeInCategory = (
    wingId: string,
    category: 'regular' | 'premium',
    typeId: string
  ) => {
    updateCategory(wingId, category, (prev) => ({
      ...prev,
      selectedTypeIds: prev.selectedTypeIds.includes(typeId)
        ? prev.selectedTypeIds.filter((id) => id !== typeId)
        : [...prev.selectedTypeIds, typeId],
    }));
  };

  const toggleWing = (wingId: string) => {
    setOpenWingIds((prev) =>
      prev.includes(wingId)
        ? prev.filter((id) => id !== wingId)
        : [...prev, wingId]
    );
  };

  const handleAddParkingType = (name: string, price: string) => {
    const id = `ptype-${Date.now()}`;
    onChangeState({
      ...state,
      parkingTypes: [...state.parkingTypes, { id, name, price }],
    });
  };

  const handleToggleAmenity = (amenity: string) => {
    const exists = state.selectedAmenities.includes(amenity);
    onChangeState({
      ...state,
      selectedAmenities: exists
        ? state.selectedAmenities.filter((a) => a !== amenity)
        : [...state.selectedAmenities, amenity],
    });
  };

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-4">
        <div className="pb-3 border-b border-gray-100">
          <h3 className="text-sm font-bold text-[#1a1a1a]">
            Parking Plan ({projectType})
          </h3>
          <p className="text-[11px] text-gray-500">
            Select your parking allotment and configurations
          </p>
        </div>

        {projectType === 'Township' && (
          <div className="flex flex-wrap items-center gap-2">
            {scaleStructure.towers.map((tower) => {
              const isActive = tower.id === activeTower?.id;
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
            const wingParking = getWingParking(wing.id);
            const regCount = wingParking.regular.enabled
              ? Number(wingParking.regular.count) || 0
              : 0;
            const premCount = wingParking.premium.enabled
              ? Number(wingParking.premium.count) || 0
              : 0;
            const totalAllocated = regCount + premCount;
            const targetTotal = Number(wing.totalCarParking) || 50;

            return (
              <div
                key={wing.id}
                className="border border-gray-200 rounded-xl overflow-hidden"
              >
                <div
                  onClick={() => toggleWing(wing.id)}
                  className="px-4 py-2.5 bg-[#FFF7CE] flex items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#5C3D00]">
                    <span>Wing Name:</span>
                    <span className="px-2.5 py-0.5 rounded bg-white border border-gray-200 text-gray-800">
                      {wing.name || `Wing ${idx + 1}`}
                    </span>
                  </div>
                  {projectType !== 'Standalone' &&
                    (isOpen ? (
                      <ChevronUp className="w-4 h-4 text-gray-600" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-600" />
                    ))}
                </div>

                {isOpen && (
                  <div className="p-4 overflow-x-auto">
                    <table className="w-full text-xs text-left min-w-[640px]">
                      <thead>
                        <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-600">
                          <th className="py-2 pr-3">Parking Category</th>
                          <th className="py-2 px-3">Parking Type</th>
                          <th className="py-2 px-3">Total No. of Parking</th>
                          <th className="py-2 pl-3">Parking Pricing</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        <ParkingCategoryRow
                          label="Regular Parking"
                          config={wingParking.regular}
                          parkingTypes={state.parkingTypes}
                          onToggleEnabled={(enabled) =>
                            updateCategory(wing.id, 'regular', (prev) => ({
                              ...prev,
                              enabled,
                            }))
                          }
                          onToggleType={(typeId) =>
                            toggleTypeInCategory(wing.id, 'regular', typeId)
                          }
                          onChangeCount={(count) =>
                            updateCategory(wing.id, 'regular', (prev) => ({
                              ...prev,
                              count,
                            }))
                          }
                          onOpenAddType={() => setAddTypeOpen(true)}
                        />
                        <ParkingCategoryRow
                          label="Premium Parking"
                          config={wingParking.premium}
                          parkingTypes={state.parkingTypes}
                          onToggleEnabled={(enabled) =>
                            updateCategory(wing.id, 'premium', (prev) => ({
                              ...prev,
                              enabled,
                            }))
                          }
                          onToggleType={(typeId) =>
                            toggleTypeInCategory(wing.id, 'premium', typeId)
                          }
                          onChangeCount={(count) =>
                            updateCategory(wing.id, 'premium', (prev) => ({
                              ...prev,
                              count,
                            }))
                          }
                          onOpenAddType={() => setAddTypeOpen(true)}
                        />
                      </tbody>
                    </table>

                    <div className="pt-3 mt-2 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-gray-800">
                      <span>Total</span>
                      <span>
                        {totalAllocated}/{targetTotal}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <AmenitiesCard
        selectedAmenities={state.selectedAmenities}
        onToggleAmenity={handleToggleAmenity}
        onClearAll={() => onChangeState({ ...state, selectedAmenities: [] })}
      />

      <AddParkingTypeModal
        open={addTypeOpen}
        onOpenChange={setAddTypeOpen}
        onAddType={handleAddParkingType}
      />
    </div>
  );
};

export default ParkingAmenitiesSection;

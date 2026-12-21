import { Pencil, Plus, Trash2 } from 'lucide-react';
import type { MasterLabelItem } from '@/features/operations/masters/mastersTypes';

interface ParkingConfigurationCardProps {
  categories: MasterLabelItem[];
  parkingTypes: MasterLabelItem[];
  onAddCategory: () => void;
  onEditCategory: (item: MasterLabelItem) => void;
  onDeleteCategory: (id: string) => void;
  onAddParkingType: () => void;
  onEditParkingType: (item: MasterLabelItem) => void;
  onDeleteParkingType: (id: string) => void;
}

const ParkingConfigurationCard = ({
  categories,
  parkingTypes,
  onAddCategory,
  onEditCategory,
  onDeleteCategory,
  onAddParkingType,
  onEditParkingType,
  onDeleteParkingType,
}: ParkingConfigurationCardProps) => {
  return (
    <section className="bg-white rounded-2xl border border-gray-200/90 p-5 space-y-4 shadow-2xs">
      <h2 className="text-sm font-bold text-gray-900">Parking Configuration</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold text-gray-700">
              A. Parking Categories
            </h3>
               <button
        type="button"
        onClick={onAddCategory}
        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-700 border border-[#E5E7EB] hover:text-[#60337C] hover:border-[#60337C] transition-colors cursor-pointer"
      >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>

          <div className="space-y-2">
            {categories.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-gray-200/80"
              >
                <span className="text-xs font-medium text-gray-800">
                  {item.label}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Edit ${item.label}`}
                    onClick={() => onEditCategory(item)}
                    className="p-1 rounded text-gray-500 hover:bg-gray-100 hover:text-[#60337C]"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${item.label}`}
                    onClick={() => onDeleteCategory(item.id)}
                    className="p-1 rounded text-red-500 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold text-gray-700">
              B. Parking Types
            </h3>
            <button
              type="button"
              onClick={onAddParkingType}
              className="inline-flex items-center gap-1 text-xs font-semibold text-gray-700 hover:text-[#60337C]"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>

          <div className="space-y-2">
            {parkingTypes.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-gray-200/80"
              >
                <span className="text-xs font-medium text-gray-800">
                  {item.label}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Edit ${item.label}`}
                    onClick={() => onEditParkingType(item)}
                    className="p-1 rounded text-gray-500 hover:bg-gray-100 hover:text-[#60337C]"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${item.label}`}
                    onClick={() => onDeleteParkingType(item.id)}
                    className="p-1 rounded text-red-500 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParkingConfigurationCard;

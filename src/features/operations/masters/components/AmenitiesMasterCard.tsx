import { Building2, Pencil, Plus, Trash2 } from 'lucide-react';
import type { MasterConfigItem } from '@/features/operations/masters/mastersTypes';
import PurpleSwitch from './PurpleSwitch';

interface AmenitiesMasterCardProps {
  amenities: MasterConfigItem[];
  onAddClick: () => void;
  onEditClick: (item: MasterConfigItem) => void;
  onToggleItem: (id: string) => void;
  onDeleteItem: (id: string) => void;
}

const AmenitiesMasterCard = ({
  amenities,
  onAddClick,
  onEditClick,
  onToggleItem,
  onDeleteItem,
}: AmenitiesMasterCardProps) => {
  return (
    <section className="bg-white rounded-2xl border border-gray-200/90 p-5 space-y-4 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-gray-900">Amenities</h2>
          <p className="text-[11px] text-gray-500 mt-0.5">
            Purpose: Used in Project configuration &amp; marketing data
          </p>
        </div>

        <button
          type="button"
          onClick={onAddClick}
          className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-[#60337C] hover:bg-[#60337C] text-white text-xs font-semibold transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add New Amenity</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {amenities.map((amenity) => (
          <div
            key={amenity.id}
            className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-gray-200/80 bg-white"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-[#F3ECFB] text-[#60337C] flex items-center justify-center shrink-0">
                <Building2 className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs font-semibold text-gray-800 truncate">
                {amenity.label}
              </span>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <PurpleSwitch
                checked={amenity.enabled}
                onChange={() => onToggleItem(amenity.id)}
                ariaLabel={`Toggle ${amenity.label}`}
              />
              <button
                type="button"
                aria-label={`Edit ${amenity.label}`}
                onClick={() => onEditClick(amenity)}
                className="p-1 rounded text-gray-500 hover:bg-gray-100 hover:text-[#60337C]"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label={`Delete ${amenity.label}`}
                onClick={() => onDeleteItem(amenity.id)}
                className="p-1 rounded text-red-500 hover:bg-red-50"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AmenitiesMasterCard;

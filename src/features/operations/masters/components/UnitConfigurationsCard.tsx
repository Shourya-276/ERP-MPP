import { Pencil, Plus, Trash2 } from 'lucide-react';
import type { MasterConfigItem } from '@/features/operations/masters/mastersTypes';
import PurpleSwitch from './PurpleSwitch';

interface UnitConfigurationsCardProps {
  items: MasterConfigItem[];
  onAddClick: () => void;
  onEditClick: (item: MasterConfigItem) => void;
  onToggleItem: (id: string) => void;
  onDeleteItem: (id: string) => void;
}

const UnitConfigurationsCard = ({
  items,
  onAddClick,
  onEditClick,
  onToggleItem,
  onDeleteItem,
}: UnitConfigurationsCardProps) => {
  return (
    <section className="bg-white rounded-2xl border border-gray-200/90 p-5 space-y-4 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-gray-900">Unit Configurations</h2>
          <p className="text-[11px] text-gray-500 mt-0.5">
            Purpose: Used in Projects &amp; Inventory
          </p>
        </div>

        <button
          type="button"
          onClick={onAddClick}
          className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-[#60337C] hover:bg-[#60337C] text-white text-xs font-semibold transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add New Configuration</span>
        </button>
      </div>

      <div className="space-y-2.5">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-gray-200/80 bg-white"
          >
            <span className="text-xs font-semibold text-gray-800">
              {item.label}
            </span>

            <div className="flex items-center gap-3">
              <PurpleSwitch
                checked={item.enabled}
                onChange={() => onToggleItem(item.id)}
                ariaLabel={`Toggle ${item.label}`}
              />
              <button
                type="button"
                aria-label={`Edit ${item.label}`}
                onClick={() => onEditClick(item)}
                className="p-1 rounded text-gray-500 hover:bg-gray-100 hover:text-[#60337C]"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label={`Delete ${item.label}`}
                onClick={() => onDeleteItem(item.id)}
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

export default UnitConfigurationsCard;

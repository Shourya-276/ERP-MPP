import { Pencil, Plus, Trash2 } from 'lucide-react';
import type { CustomMasterSection, MasterConfigItem } from '@/features/operations/masters/mastersTypes';
import PurpleSwitch from './PurpleSwitch';

interface CustomMasterSectionCardProps {
  section: CustomMasterSection;
  onAddItem: (sectionId: string) => void;
  onEditItem: (sectionId: string, item: MasterConfigItem) => void;
  onToggleItem: (sectionId: string, itemId: string) => void;
  onDeleteItem: (sectionId: string, itemId: string) => void;
  onDeleteSection: (sectionId: string) => void;
}

const CustomMasterSectionCard = ({
  section,
  onAddItem,
  onEditItem,
  onToggleItem,
  onDeleteItem,
  onDeleteSection,
}: CustomMasterSectionCardProps) => {
  return (
    <section className="bg-white rounded-2xl border border-gray-200/90 p-5 space-y-4 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-gray-900">{section.title}</h2>
          {section.purpose && (
            <p className="text-[11px] text-gray-500 mt-0.5">
              Purpose: {section.purpose}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onAddItem(section.id)}
            className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-[#60337C] hover:bg-[#60337C] text-white text-xs font-semibold transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Item</span>
          </button>
          <button
            type="button"
            aria-label={`Delete section ${section.title}`}
            onClick={() => onDeleteSection(section.id)}
            className="p-1.5 rounded-lg text-red-500 hover:bg-red-50"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {section.items.length === 0 ? (
        <p className="text-xs text-gray-400 py-2">
          No entries added yet. Click &ldquo;+ Add Item&rdquo; to create one.
        </p>
      ) : (
        <div className="space-y-2">
          {section.items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-gray-200/80"
            >
              <span className="text-xs font-semibold text-gray-800">
                {item.label}
              </span>
              <div className="flex items-center gap-3">
                <PurpleSwitch
                  checked={item.enabled}
                  onChange={() => onToggleItem(section.id, item.id)}
                  ariaLabel={`Toggle ${item.label}`}
                />
                <button
                  type="button"
                  aria-label={`Edit ${item.label}`}
                  onClick={() => onEditItem(section.id, item)}
                  className="p-1 rounded text-gray-500 hover:bg-gray-100 hover:text-[#60337C]"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  aria-label={`Delete ${item.label}`}
                  onClick={() => onDeleteItem(section.id, item.id)}
                  className="p-1 rounded text-red-500 hover:bg-red-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default CustomMasterSectionCard;

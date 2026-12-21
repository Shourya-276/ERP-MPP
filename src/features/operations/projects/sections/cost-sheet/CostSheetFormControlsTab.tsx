import { Plus, Trash2 } from 'lucide-react';
import type {
  CostSheetFieldConfig,
  CostSheetFieldType,
} from '@/features/operations/projects/costSheetTypes';

interface CostSheetFormControlsTabProps {
  fields: CostSheetFieldConfig[];
  onAddField: () => void;
  onUpdateField: (
    id: string,
    key: keyof Omit<CostSheetFieldConfig, 'id'>,
    value: string | boolean
  ) => void;
  onRemoveField: (id: string) => void;
}

const FIELD_TYPES: CostSheetFieldType[] = [
  'Auto-filled',
  'Dropdown',
  'Text',
  'Auto-calcu',
];

const CostSheetFormControlsTab = ({
  fields,
  onAddField,
  onUpdateField,
  onRemoveField,
}: CostSheetFormControlsTabProps) => {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-[#1a1a1a]">
            Cost Sheet Form Controls
          </h3>
          <p className="text-[11px] text-gray-500">
            Manage and configure all form fields for the cost sheet system
          </p>
        </div>
        <button
          type="button"
          onClick={onAddField}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#60337C] text-white text-xs font-semibold hover:bg-[#60337C]"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Custom Field</span>
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-3 overflow-x-auto">
        <p className="text-xs font-bold text-gray-800">
          Form Fields Configuration
        </p>
        <table className="w-full text-xs text-left min-w-[680px]">
          <thead>
            <tr className="border-b border-gray-100 text-[10px] font-bold text-gray-500 uppercase tracking-wider">
              <th className="py-2 pr-3">Field Name</th>
              <th className="py-2 px-3">Type</th>
              <th className="py-2 px-3 text-center">Required</th>
              <th className="py-2 px-3 text-center">Editable</th>
              <th className="py-2 px-3">Default Value</th>
              <th className="py-2 pl-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {fields.map((field) => (
              <tr key={field.id}>
                <td className="py-2.5 pr-3 font-medium text-gray-800">
                  <input
                    type="text"
                    value={field.fieldName}
                    onChange={(e) =>
                      onUpdateField(field.id, 'fieldName', e.target.value)
                    }
                    className="w-full h-7 px-2 rounded border border-transparent hover:border-gray-200 focus:border-gray-300 focus:outline-none text-xs"
                  />
                </td>
                <td className="py-2.5 px-3">
                  <select
                    aria-label={`Type for ${field.fieldName}`}
                    value={field.type}
                    onChange={(e) =>
                      onUpdateField(
                        field.id,
                        'type',
                        e.target.value as CostSheetFieldType
                      )
                    }
                    className="h-7 px-2 rounded border border-gray-200 bg-white text-xs text-gray-700"
                  >
                    {FIELD_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="py-2.5 px-3 text-center">
                  <input
                    type="checkbox"
                    aria-label={`Required for ${field.fieldName}`}
                    checked={field.required}
                    onChange={(e) =>
                      onUpdateField(field.id, 'required', e.target.checked)
                    }
                    className="rounded border-gray-300"
                  />
                </td>
                <td className="py-2.5 px-3 text-center">
                  <input
                    type="checkbox"
                    aria-label={`Editable for ${field.fieldName}`}
                    checked={field.editable}
                    onChange={(e) =>
                      onUpdateField(field.id, 'editable', e.target.checked)
                    }
                    className="rounded border-gray-300"
                  />
                </td>
                <td className="py-2.5 px-3">
                  <input
                    type="text"
                    value={field.defaultValue}
                    onChange={(e) =>
                      onUpdateField(field.id, 'defaultValue', e.target.value)
                    }
                    className="w-36 h-7 px-2.5 rounded border border-gray-200 bg-white text-xs text-gray-700"
                  />
                </td>
                <td className="py-2.5 pl-3 text-right">
                  <button
                    type="button"
                    aria-label={`Delete ${field.fieldName}`}
                    onClick={() => onRemoveField(field.id)}
                    className="p-1 rounded text-red-500 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CostSheetFormControlsTab;

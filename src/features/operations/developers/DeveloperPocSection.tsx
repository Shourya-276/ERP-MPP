import { useState } from 'react';
import { Check, Minus, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export const DEFAULT_POC_DEPARTMENTS = [
  'Sales',
  'Marketing',
  'Engineer',
  'Legal',
] as const;

export interface DeveloperPocEntry {
  id: string;
  department: string;
  customDepartment: string;
  executiveName: string;
  contactNumber: string;
  emailId: string;
}

interface DeveloperPocSectionProps {
  isOpen: boolean;
  onToggle: () => void;
  entries: DeveloperPocEntry[];
  onAddEntry: () => void;
  onUpdateEntry: <K extends keyof DeveloperPocEntry>(
    id: string,
    key: K,
    value: DeveloperPocEntry[K]
  ) => void;
  onRemoveEntry: (id: string) => void;
}

const inputClass =
  'w-full h-9 px-3 rounded-lg border border-gray-200 bg-white text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200';

const DeveloperPocSection = ({
  isOpen,
  onToggle,
  entries,
  onAddEntry,
  onUpdateEntry,
  onRemoveEntry,
}: DeveloperPocSectionProps) => {
  const [customDepartments, setCustomDepartments] = useState<string[]>([]);

  const departmentOptions = [...DEFAULT_POC_DEPARTMENTS, ...customDepartments];

  const handleSaveCustomDepartment = (entry: DeveloperPocEntry) => {
    const trimmed = entry.customDepartment.trim();
    if (!trimmed) return;

    const existing = departmentOptions.find(
      (dept) => dept.toLowerCase() === trimmed.toLowerCase()
    );
    const resolvedDepartment = existing ?? trimmed;

    if (!existing) {
      setCustomDepartments((prev) => [...prev, trimmed]);
    }

    onUpdateEntry(entry.id, 'department', resolvedDepartment);
    onUpdateEntry(entry.id, 'customDepartment', '');
    toast.info(`Preview only — department "${resolvedDepartment}" saved locally.`);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-5 py-3.5 bg-[#FAF7FD] flex items-center justify-between text-left"
      >
        <span className="text-sm font-bold text-[#60337C]">D. POC</span>
        {isOpen ? (
          <Minus className="w-4 h-4 text-[#60337C]" />
        ) : (
          <Plus className="w-4 h-4 text-[#60337C]" />
        )}
      </button>

      {isOpen && (
        <div className="p-5 space-y-4">
          <div className="space-y-4">
            {entries.map((entry, index) => {
              const isOtherSelected = entry.department === 'Other';

              return (
                <div
                  key={entry.id}
                  className="rounded-xl border border-gray-200 bg-slate-50/40 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#60337C]">
                      POC {index + 1}
                    </span>
                    {entries.length > 1 && (
                      <button
                        type="button"
                        aria-label={`Remove POC ${index + 1}`}
                        onClick={() => onRemoveEntry(entry.id)}
                        className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-start">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-gray-700">
                        Department
                      </label>
                      <select
                        aria-label={`POC ${index + 1} Department`}
                        value={entry.department}
                        onChange={(e) => {
                          const nextDept = e.target.value;
                          onUpdateEntry(entry.id, 'department', nextDept);
                          if (nextDept !== 'Other') {
                            onUpdateEntry(entry.id, 'customDepartment', '');
                          }
                        }}
                        className={inputClass}
                      >
                        <option value="">Select department</option>
                        {departmentOptions.map((dept) => (
                          <option key={dept} value={dept}>
                            {dept}
                          </option>
                        ))}
                        <option value="Other">Other</option>
                      </select>

                      {isOtherSelected && (
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            aria-label={`POC ${index + 1} Custom Department`}
                            placeholder="Enter department"
                            value={entry.customDepartment}
                            onChange={(e) =>
                              onUpdateEntry(
                                entry.id,
                                'customDepartment',
                                e.target.value
                              )
                            }
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleSaveCustomDepartment(entry);
                              }
                            }}
                            className={inputClass}
                          />
                          <button
                            type="button"
                            disabled={!entry.customDepartment.trim()}
                            onClick={() => handleSaveCustomDepartment(entry)}
                            className="inline-flex items-center gap-1 h-9 px-3 rounded-lg bg-[#60337C] text-white text-xs font-semibold hover:bg-[#4A1D59] disabled:opacity-40 shrink-0 transition-colors"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Save</span>
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-gray-700">
                        Executive Name
                      </label>
                      <input
                        type="text"
                        aria-label={`POC ${index + 1} Executive Name`}
                        placeholder="Enter executive name"
                        value={entry.executiveName}
                        onChange={(e) =>
                          onUpdateEntry(
                            entry.id,
                            'executiveName',
                            e.target.value
                          )
                        }
                        className={inputClass}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-gray-700">
                        Contact Number
                      </label>
                      <input
                        type="tel"
                        aria-label={`POC ${index + 1} Contact Number`}
                        placeholder="Enter contact number"
                        value={entry.contactNumber}
                        onChange={(e) =>
                          onUpdateEntry(
                            entry.id,
                            'contactNumber',
                            e.target.value
                          )
                        }
                        className={inputClass}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-gray-700">
                        Email ID
                      </label>
                      <input
                        type="email"
                        aria-label={`POC ${index + 1} Email ID`}
                        placeholder="Enter email ID"
                        value={entry.emailId}
                        onChange={(e) =>
                          onUpdateEntry(entry.id, 'emailId', e.target.value)
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onAddEntry}
            className="text-xs font-semibold text-[#60337C] hover:underline"
          >
            + Add POC
          </button>
        </div>
      )}
    </div>
  );
};

export default DeveloperPocSection;

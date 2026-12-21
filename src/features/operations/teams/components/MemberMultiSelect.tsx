import { ChevronDown, X } from 'lucide-react';
import type { DirectoryEmployee } from '@/features/operations/teams/teamsTypes';

interface EmployeeStackPickerProps {
  label: string;
  required?: boolean;
  placeholder?: string;
  directory: DirectoryEmployee[];
  selectedIds: string[];
  onChangeIds: (nextIds: string[]) => void;
  showCards?: boolean;
}

/**
 * Dropdown multi-picker that displays selected employees either as compact chips
 * or as stacked name/role cards matching the Figma Add Department/Team/Member modals.
 */
export const EmployeeStackPicker = ({
  label,
  required,
  placeholder = 'Select team members',
  directory,
  selectedIds,
  onChangeIds,
  showCards = true,
}: EmployeeStackPickerProps) => {
  const availableEmployees = directory.filter(
    (emp) => !selectedIds.includes(emp.id)
  );

  const selectedEmployees = selectedIds
    .map((id) => directory.find((emp) => emp.id === id))
    .filter((emp): emp is DirectoryEmployee => Boolean(emp));

  const handleAdd = (empId: string) => {
    if (!empId || selectedIds.includes(empId)) return;
    onChangeIds([...selectedIds, empId]);
  };

  const handleRemove = (empId: string) => {
    onChangeIds(selectedIds.filter((id) => id !== empId));
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-gray-800">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>

      <div className="relative">
        <select
          value=""
          onChange={(e) => handleAdd(e.target.value)}
          className="w-full h-9 pl-3 pr-8 rounded-lg border border-gray-200 bg-white text-xs text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-purple-200"
        >
          <option value="">{placeholder}</option>
          {availableEmployees.map((emp) => (
            <option key={emp.id} value={emp.id}>
              {emp.name} ({emp.roleTitle})
            </option>
          ))}
        </select>
        <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>

      {selectedEmployees.length > 0 &&
        (showCards ? (
          <div className="space-y-1.5">
            {selectedEmployees.map((emp) => (
              <div
                key={emp.id}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-gray-200 bg-gray-50/70"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-gray-800 truncate">
                    {emp.name}
                  </p>
                  <p className="text-[11px] text-gray-400 truncate">
                    {emp.roleTitle}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={`Remove ${emp.name}`}
                  onClick={() => handleRemove(emp.id)}
                  className="p-1 rounded text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {selectedEmployees.map((emp) => (
              <span
                key={emp.id}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-purple-50 border border-purple-100 text-[11px] font-medium text-[#60337C]"
              >
                <span>{emp.name}</span>
                <button
                  type="button"
                  aria-label={`Remove ${emp.name}`}
                  onClick={() => handleRemove(emp.id)}
                  className="text-purple-400 hover:text-red-500"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        ))}
    </div>
  );
};

interface ProjectChipPickerProps {
  label?: string;
  availableProjects: string[];
  selectedProjects: string[];
  onChangeProjects: (next: string[]) => void;
}

/** Multi-project select control with removable project badge chips. */
export const ProjectChipPicker = ({
  label = 'Assigned Projects',
  availableProjects,
  selectedProjects,
  onChangeProjects,
}: ProjectChipPickerProps) => {
  const unselected = availableProjects.filter(
    (project) => !selectedProjects.includes(project)
  );

  const handleAdd = (project: string) => {
    if (!project || selectedProjects.includes(project)) return;
    onChangeProjects([...selectedProjects, project]);
  };

  const handleRemove = (project: string) => {
    onChangeProjects(selectedProjects.filter((item) => item !== project));
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-gray-800">
        {label}
      </label>

      <div className="relative">
        <select
          value=""
          onChange={(e) => handleAdd(e.target.value)}
          className="w-full h-9 pl-3 pr-8 rounded-lg border border-gray-200 bg-white text-xs text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-purple-200"
        >
          <option value="">Select projects</option>
          {unselected.map((project) => (
            <option key={project} value={project}>
              {project}
            </option>
          ))}
        </select>
        <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>

      {selectedProjects.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {selectedProjects.map((project) => (
            <span
              key={project}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-[11px] font-medium text-slate-700"
            >
              <span>{project}</span>
              <button
                type="button"
                aria-label={`Remove ${project}`}
                onClick={() => handleRemove(project)}
                className="text-slate-400 hover:text-red-500"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

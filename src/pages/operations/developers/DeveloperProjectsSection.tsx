import { Plus, Minus } from 'lucide-react';

export interface DeveloperProjectDraft {
  id: string;
  projectName: string;
  category: string;
  location: string;
  coordinates: string;
  pincode: string;
  status: string;
}

interface DeveloperProjectsSectionProps {
  isOpen: boolean;
  onToggle: () => void;
  projects: DeveloperProjectDraft[];
  onAddProject: () => void;
  onUpdateProject: (
    id: string,
    key: keyof Omit<DeveloperProjectDraft, 'id'>,
    value: string
  ) => void;
  onSaveChanges: () => void;
  onCancel: () => void;
}

const cellInputClass =
  'w-full h-8 px-2.5 rounded-md border border-gray-200 bg-white text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200';

const DeveloperProjectsSection = ({
  isOpen,
  onToggle,
  projects,
  onAddProject,
  onUpdateProject,
  onSaveChanges,
  onCancel,
}: DeveloperProjectsSectionProps) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-5 py-3.5 bg-[#FAF7FD] flex items-center justify-between text-left"
      >
        <span className="text-sm font-bold text-[#4A1D59]">
          B. Developer Projects
        </span>
        {isOpen ? (
          <Minus className="w-4 h-4 text-[#4A1D59]" />
        ) : (
          <Plus className="w-4 h-4 text-[#4A1D59]" />
        )}
      </button>

      {isOpen && (
        <div className="p-5 space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left min-w-[720px]">
              <thead>
                <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-600">
                  <th className="py-2 pr-2">Project Name</th>
                  <th className="py-2 px-2">Project Category</th>
                  <th className="py-2 px-2">Location</th>
                  <th className="py-2 px-2">Coordinates</th>
                  <th className="py-2 px-2">Pincode</th>
                  <th className="py-2 pl-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {projects.map((row) => (
                  <tr key={row.id}>
                    <td className="py-2.5 pr-2">
                      <input
                        type="text"
                        placeholder="Enter project name"
                        value={row.projectName}
                        onChange={(e) =>
                          onUpdateProject(row.id, 'projectName', e.target.value)
                        }
                        className={cellInputClass}
                      />
                    </td>
                    <td className="py-2.5 px-2">
                      <select
                        aria-label="Project Category"
                        value={row.category}
                        onChange={(e) =>
                          onUpdateProject(row.id, 'category', e.target.value)
                        }
                        className={cellInputClass}
                      >
                        <option value="">Select Category</option>
                        <option value="Standalone">Standalone</option>
                        <option value="Complex">Complex</option>
                        <option value="Township">Township</option>
                      </select>
                    </td>
                    <td className="py-2.5 px-2">
                      <input
                        type="text"
                        placeholder="Enter Location"
                        value={row.location}
                        onChange={(e) =>
                          onUpdateProject(row.id, 'location', e.target.value)
                        }
                        className={cellInputClass}
                      />
                    </td>
                    <td className="py-2.5 px-2">
                      <input
                        type="text"
                        placeholder="Enter coordinates"
                        value={row.coordinates}
                        onChange={(e) =>
                          onUpdateProject(row.id, 'coordinates', e.target.value)
                        }
                        className={cellInputClass}
                      />
                    </td>
                    <td className="py-2.5 px-2">
                      <input
                        type="text"
                        placeholder="Enter pincode"
                        value={row.pincode}
                        onChange={(e) =>
                          onUpdateProject(row.id, 'pincode', e.target.value)
                        }
                        className={cellInputClass}
                      />
                    </td>
                    <td className="py-2.5 pl-2">
                      <select
                        aria-label="Project Status"
                        value={row.status}
                        onChange={(e) =>
                          onUpdateProject(row.id, 'status', e.target.value)
                        }
                        className={cellInputClass}
                      >
                        <option value="">Select Status</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Ongoing">Ongoing</option>
                        <option value="Upcoming">Upcoming</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            type="button"
            onClick={onAddProject}
            className="text-xs font-semibold text-[#4A1D59] hover:underline"
          >
            + Add Project
          </button>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onSaveChanges}
              className="px-4 py-1.5 rounded-lg bg-[#4A1D59] text-white text-xs font-semibold hover:bg-[#60337C]"
            >
              Save Changes
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeveloperProjectsSection;

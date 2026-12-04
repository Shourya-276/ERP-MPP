import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { ProjectChipPicker } from './MemberMultiSelect';

interface AssignProjectsModalProps {
  open: boolean;
  teamName: string;
  availableProjects: string[];
  currentProjects: string[];
  onClose: () => void;
  onSaveProjects: (projects: string[]) => void;
}

const AssignProjectsModal = ({
  open,
  teamName,
  availableProjects,
  currentProjects,
  onClose,
  onSaveProjects,
}: AssignProjectsModalProps) => {
  const [selectedProjects, setSelectedProjects] = useState<string[]>([]);

  useEffect(() => {
    if (open) {
      setSelectedProjects(currentProjects);
    }
  }, [open, currentProjects]);

  if (!open) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSaveProjects(selectedProjects);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="assign-projects-modal-title"
    >
      <div className="bg-white rounded-2xl w-full max-w-md shadow-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2
            id="assign-projects-modal-title"
            className="text-sm font-bold text-gray-900"
          >
            Assign Projects — {teamName}
          </h2>
          <button
            type="button"
            aria-label="Close Assign Projects modal"
            onClick={onClose}
            className="p-1 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <ProjectChipPicker
            label="Assigned Projects"
            availableProjects={availableProjects}
            selectedProjects={selectedProjects}
            onChangeProjects={setSelectedProjects}
          />

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-4 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-9 px-4 rounded-lg bg-[#4A1D59] hover:bg-[#371D45] text-white text-xs font-semibold"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AssignProjectsModal;

import { useState } from 'react';
import { X } from 'lucide-react';
import type { DirectoryEmployee, TeamMember } from '@/features/operations/teams/teamsTypes';
import { buildMemberFromEmployee } from '@/features/operations/teams/teamsUtils';
import { EmployeeStackPicker } from './MemberMultiSelect';

interface AddMemberModalProps {
  open: boolean;
  departmentName: string;
  teamName: string;
  teamProjects: string[];
  existingMemberNames: string[];
  directory: DirectoryEmployee[];
  onClose: () => void;
  onAddMembers: (members: TeamMember[]) => void;
}

const AddMemberModal = ({
  open,
  departmentName,
  teamName,
  teamProjects,
  existingMemberNames,
  directory,
  onClose,
  onAddMembers,
}: AddMemberModalProps) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  if (!open) return null;

  const eligibleDirectory = directory.filter(
    (emp) => !existingMemberNames.includes(emp.name)
  );

  const handleClose = () => {
    setSelectedIds([]);
    onClose();
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (selectedIds.length === 0) return;

    const newMembers = selectedIds
      .map((id) => eligibleDirectory.find((emp) => emp.id === id))
      .filter((emp): emp is DirectoryEmployee => Boolean(emp))
      .map((emp) => buildMemberFromEmployee(emp, teamProjects));

    onAddMembers(newMembers);
    setSelectedIds([]);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-member-modal-title"
    >
      <div className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] flex flex-col shadow-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
          <h2
            id="add-member-modal-title"
            className="text-sm font-bold text-gray-900"
          >
            Add Member
          </h2>
          <button
            type="button"
            aria-label="Close Add Member modal"
            onClick={handleClose}
            className="p-1 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-5 space-y-4 overflow-y-auto flex-1"
        >
          <div>
            <label className="block text-xs font-semibold text-gray-800 mb-1.5">
              Department
            </label>
            <input
              type="text"
              readOnly
              value={departmentName}
              className="w-full h-9 px-3 rounded-lg border border-gray-200 bg-gray-50 text-xs text-gray-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-800 mb-1.5">
              Team
            </label>
            <input
              type="text"
              readOnly
              value={teamName}
              className="w-full h-9 px-3 rounded-lg border border-gray-200 bg-gray-50 text-xs text-gray-600 focus:outline-none"
            />
          </div>

          <EmployeeStackPicker
            label="Team Members"
            required
            directory={eligibleDirectory}
            selectedIds={selectedIds}
            onChangeIds={setSelectedIds}
          />

          <button
            type="submit"
            disabled={selectedIds.length === 0}
            className="w-full h-10 rounded-xl bg-[#60337C] hover:bg-[#60337C] text-white text-xs font-semibold transition-colors disabled:opacity-40"
          >
            Save
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddMemberModal;

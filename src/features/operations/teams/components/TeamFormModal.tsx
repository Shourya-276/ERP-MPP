import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type {
  DepartmentTeam,
  DirectoryEmployee,
  TeamEntityStatus,
} from '@/features/operations/teams/teamsTypes';
import { createTeamFromDraft } from '@/features/operations/teams/teamsUtils';
import { EmployeeStackPicker, ProjectChipPicker } from './MemberMultiSelect';

interface TeamFormModalProps {
  open: boolean;
  departmentName: string;
  editingTeam: DepartmentTeam | null;
  directory: DirectoryEmployee[];
  availableProjects: string[];
  onClose: () => void;
  onSaveTeam: (team: DepartmentTeam, isEdit: boolean) => void;
}

function matchDirectoryIdsByNames(
  names: string[],
  directory: DirectoryEmployee[]
): string[] {
  return names
    .map((name) => directory.find((emp) => emp.name === name)?.id)
    .filter((id): id is string => Boolean(id));
}

const TeamFormModal = ({
  open,
  departmentName,
  editingTeam,
  directory,
  availableProjects,
  onClose,
  onSaveTeam,
}: TeamFormModalProps) => {
  const [teamName, setTeamName] = useState('');
  const [leaderIds, setLeaderIds] = useState<string[]>([]);
  const [memberIds, setMemberIds] = useState<string[]>([]);
  const [assignedProjects, setAssignedProjects] = useState<string[]>([]);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (!open) return;
    if (editingTeam) {
      setTeamName(editingTeam.name);
      setLeaderIds(matchDirectoryIdsByNames(editingTeam.teamLeaders, directory));
      setMemberIds(
        matchDirectoryIdsByNames(
          editingTeam.members.map((m) => m.name),
          directory
        )
      );
      setAssignedProjects(editingTeam.assignedProjects);
      setIsActive(editingTeam.status === 'Active');
    } else {
      setTeamName('');
      setLeaderIds([]);
      setMemberIds([]);
      setAssignedProjects([]);
      setIsActive(true);
    }
  }, [open, editingTeam, directory]);

  if (!open) return null;

  const canSave = teamName.trim().length > 0;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!canSave) return;

    const leaderNames = leaderIds
      .map((id) => directory.find((emp) => emp.id === id)?.name)
      .filter((name): name is string => Boolean(name));

    const status: TeamEntityStatus = isActive ? 'Active' : 'Inactive';

    if (editingTeam) {
      // Preserve any existing generated members that aren't in the employee directory
      const existingCustomMembers = editingTeam.members.filter(
        (existing) => !directory.some((emp) => emp.name === existing.name)
      );

      const rebuilt = createTeamFromDraft(
        {
          id: editingTeam.id,
          name: teamName,
          teamLeaders: leaderNames,
          memberIds,
          assignedProjects,
          status,
        },
        directory
      );

      const mergedMembers = [...rebuilt.members];
      for (const custom of existingCustomMembers) {
        if (!mergedMembers.some((m) => m.id === custom.id)) {
          mergedMembers.push({
            ...custom,
            assignedProjects:
              assignedProjects.length > 0
                ? [...assignedProjects]
                : custom.assignedProjects,
          });
        }
      }

      onSaveTeam(
        {
          ...rebuilt,
          members: mergedMembers,
        },
        true
      );
    } else {
      const created = createTeamFromDraft(
        {
          id: `team-${Date.now()}`,
          name: teamName,
          teamLeaders: leaderNames,
          memberIds,
          assignedProjects,
          status,
        },
        directory
      );
      onSaveTeam(created, false);
    }

    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="team-form-modal-title"
    >
      <div className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] flex flex-col shadow-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
          <h2
            id="team-form-modal-title"
            className="text-sm font-bold text-gray-900"
          >
            {editingTeam ? 'Edit Team' : 'Add Team'}
          </h2>
          <button
            type="button"
            aria-label="Close team modal"
            onClick={onClose}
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
              Department <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              readOnly
              value={departmentName}
              className="w-full h-9 px-3 rounded-lg border border-gray-200 bg-gray-50 text-xs text-gray-600 focus:outline-none"
            />
          </div>

          <EmployeeStackPicker
            label="Assign Team Leader/s"
            required
            placeholder="Select team members"
            directory={directory}
            selectedIds={leaderIds}
            onChangeIds={setLeaderIds}
            showCards={false}
          />

          <div>
            <label className="block text-xs font-semibold text-gray-800 mb-1.5">
              Team Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="ex. Sales Team"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
          </div>

          <EmployeeStackPicker
            label="Team Members"
            required
            directory={directory}
            selectedIds={memberIds}
            onChangeIds={setMemberIds}
          />

          <ProjectChipPicker
            availableProjects={availableProjects}
            selectedProjects={assignedProjects}
            onChangeProjects={setAssignedProjects}
          />

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-semibold text-gray-800">Active</span>
            <button
              type="button"
              role="switch"
              aria-checked={isActive}
              aria-label="Team active status"
              onClick={() => setIsActive((prev) => !prev)}
              className={cn(
                'w-10 h-5 rounded-full p-0.5 transition-colors flex items-center',
                isActive ? 'bg-[#60337C] justify-end' : 'bg-gray-300 justify-start'
              )}
            >
              <span className="w-4 h-4 rounded-full bg-white shadow-xs" />
            </button>
          </div>

          <button
            type="submit"
            disabled={!canSave}
            className="w-full h-10 rounded-xl bg-[#60337C] hover:bg-[#60337C] text-white text-xs font-semibold transition-colors disabled:opacity-40"
          >
            Save
          </button>
        </form>
      </div>
    </div>
  );
};

export default TeamFormModal;

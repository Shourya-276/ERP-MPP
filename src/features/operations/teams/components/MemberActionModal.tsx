import { useEffect, useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import type {
  MemberRole,
  TeamEntityStatus,
  TeamMember,
} from '@/features/operations/teams/teamsTypes';
import { ProjectChipPicker } from './MemberMultiSelect';
import StatusPill from './StatusPill';

interface MemberActionModalProps {
  mode: 'view' | 'edit' | null;
  member: TeamMember | null;
  departmentName: string;
  teamName: string;
  availableProjects: string[];
  onClose: () => void;
  onSaveMember: (updated: TeamMember) => void;
}

const ROLE_OPTIONS: MemberRole[] = [
  'Team Lead',
  'Manager',
  'Senior Executive',
  'Executive',
];

const MemberActionModal = ({
  mode,
  member,
  departmentName,
  teamName,
  availableProjects,
  onClose,
  onSaveMember,
}: MemberActionModalProps) => {
  const [role, setRole] = useState<MemberRole>('Executive');
  const [status, setStatus] = useState<TeamEntityStatus>('Active');
  const [assignedProjects, setAssignedProjects] = useState<string[]>([]);

  useEffect(() => {
    if (!member) return;
    setRole(member.role);
    setStatus(member.status);
    setAssignedProjects(member.assignedProjects);
  }, [member]);

  if (!mode || !member) return null;

  const isView = mode === 'view';

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSaveMember({
      ...member,
      role,
      status,
      assignedProjects,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="member-action-modal-title"
    >
      <div className="bg-white rounded-2xl w-full max-w-md shadow-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2
            id="member-action-modal-title"
            className="text-sm font-bold text-gray-900"
          >
            {isView ? 'Member Details' : 'Edit Member'}
          </h2>
          <button
            type="button"
            aria-label="Close member dialog"
            onClick={onClose}
            className="p-1 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isView ? (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-gray-900">{member.name}</p>
                <p className="text-gray-500 mt-0.5">{member.email}</p>
              </div>
              <StatusPill status={member.status} />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-gray-100">
              <div>
                <p className="text-[11px] text-gray-400">Department</p>
                <p className="font-semibold text-gray-800 mt-0.5">
                  {departmentName}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-gray-400">Team</p>
                <p className="font-semibold text-gray-800 mt-0.5">{teamName}</p>
              </div>
              <div>
                <p className="text-[11px] text-gray-400">Role</p>
                <p className="font-semibold text-gray-800 mt-0.5">
                  {member.role}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-gray-400">Last Activity</p>
                <p className="font-semibold text-gray-800 mt-0.5">
                  {member.lastActivity}
                </p>
              </div>
            </div>

            <div>
              <p className="text-[11px] text-gray-400 mb-1.5">
                Assigned Project(s)
              </p>
              {member.assignedProjects.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {member.assignedProjects.map((project) => (
                    <span
                      key={project}
                      className="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 text-[11px] font-medium"
                    >
                      {project}
                    </span>
                  ))}
                </div>
              ) : (
                <span className="text-gray-400">-</span>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={onClose}
                className="h-9 px-4 rounded-lg bg-[#60337C] text-white text-xs font-semibold hover:bg-[#60337C]"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
            <div>
              <p className="font-bold text-gray-900">{member.name}</p>
              <p className="text-[11px] text-gray-400">{member.email}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-800 mb-1.5">
                  Role
                </label>
                <div className="relative">
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as MemberRole)}
                    className="w-full h-9 pl-3 pr-7 rounded-lg border border-gray-200 bg-white text-xs appearance-none focus:outline-none focus:ring-2 focus:ring-purple-200"
                  >
                    {ROLE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-800 mb-1.5">
                  Status
                </label>
                <div className="relative">
                  <select
                    value={status}
                    onChange={(e) =>
                      setStatus(e.target.value as TeamEntityStatus)
                    }
                    className="w-full h-9 pl-3 pr-7 rounded-lg border border-gray-200 bg-white text-xs appearance-none focus:outline-none focus:ring-2 focus:ring-purple-200"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>

            <ProjectChipPicker
              label="Assigned Project(s)"
              availableProjects={availableProjects}
              selectedProjects={assignedProjects}
              onChangeProjects={setAssignedProjects}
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
                className="h-9 px-4 rounded-lg bg-[#60337C] hover:bg-[#60337C] text-white text-xs font-semibold"
              >
                Save Changes
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default MemberActionModal;

import { useState } from 'react';
import { BriefcaseBusiness, Plus } from 'lucide-react';
import type {
  Department,
  DepartmentTeam,
  DirectoryEmployee,
  TeamMember,
} from './teamsTypes';
import TeamSummaryCard from './components/TeamSummaryCard';
import TeamMembersTable from './components/TeamMembersTable';
import AddMemberModal from './components/AddMemberModal';
import AssignProjectsModal from './components/AssignProjectsModal';
import MemberActionModal from './components/MemberActionModal';

interface TeamMembersViewProps {
  department: Department;
  team: DepartmentTeam;
  directory: DirectoryEmployee[];
  availableProjects: string[];
  onBackToDepartments: () => void;
  onBackToDepartment: () => void;
  onAddMembers: (departmentId: string, teamId: string, members: TeamMember[]) => void;
  onAssignProjects: (departmentId: string, teamId: string, projects: string[]) => void;
  onUpdateMember: (departmentId: string, teamId: string, updated: TeamMember) => void;
  onToggleMemberStatus: (departmentId: string, teamId: string, memberId: string) => void;
  onRemoveMember: (departmentId: string, teamId: string, memberId: string) => void;
}

const TeamMembersView = ({
  department,
  team,
  directory,
  availableProjects,
  onBackToDepartments,
  onBackToDepartment,
  onAddMembers,
  onAssignProjects,
  onUpdateMember,
  onToggleMemberStatus,
  onRemoveMember,
}: TeamMembersViewProps) => {
  const [addMemberOpen, setAddMemberOpen] = useState(false);
  const [assignProjectsOpen, setAssignProjectsOpen] = useState(false);
  const [memberModalState, setMemberModalState] = useState<{
    mode: 'view' | 'edit' | null;
    member: TeamMember | null;
  }>({ mode: null, member: null });

  return (
    <div className="space-y-4">
      <nav
        aria-label="Breadcrumb"
        className="text-xs font-medium text-gray-500 flex items-center gap-1.5"
      >
        <button
          type="button"
          onClick={onBackToDepartments}
          className="hover:text-[#60337C] transition-colors"
        >
          Teams
        </button>
        <span>&gt;</span>
        <button
          type="button"
          onClick={onBackToDepartment}
          className="hover:text-[#60337C] transition-colors"
        >
          {department.name}
        </button>
        <span>&gt;</span>
        <span className="text-[#60337C] font-semibold">{team.name}</span>
      </nav>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-[#1a1a1a]">
            {team.name} Members
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            View all employees assigned to this team and their reporting
            structure
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setAssignProjectsOpen(true)}
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-700 transition-colors"
          >
            <BriefcaseBusiness className="w-3.5 h-3.5" />
            <span>Assign Projects</span>
          </button>

          <button
            type="button"
            onClick={() => setAddMemberOpen(true)}
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[#4A1D59] hover:bg-[#60337C] text-white text-xs font-semibold transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Member</span>
          </button>
        </div>
      </div>

      <TeamSummaryCard departmentName={department.name} team={team} />

      <TeamMembersTable
        teamName={team.name}
        departmentName={department.name}
        teamLeaders={team.teamLeaders}
        availableProjects={availableProjects}
        members={team.members}
        onViewMember={(member) => setMemberModalState({ mode: 'view', member })}
        onEditMember={(member) => setMemberModalState({ mode: 'edit', member })}
        onToggleMemberStatus={(memberId) =>
          onToggleMemberStatus(department.id, team.id, memberId)
        }
        onRemoveMember={(memberId) =>
          onRemoveMember(department.id, team.id, memberId)
        }
      />

      <AddMemberModal
        open={addMemberOpen}
        departmentName={department.name}
        teamName={team.name}
        teamProjects={team.assignedProjects}
        existingMemberNames={team.members.map((m) => m.name)}
        directory={directory}
        onClose={() => setAddMemberOpen(false)}
        onAddMembers={(members) =>
          onAddMembers(department.id, team.id, members)
        }
      />

      <AssignProjectsModal
        open={assignProjectsOpen}
        teamName={team.name}
        availableProjects={availableProjects}
        currentProjects={team.assignedProjects}
        onClose={() => setAssignProjectsOpen(false)}
        onSaveProjects={(projects) =>
          onAssignProjects(department.id, team.id, projects)
        }
      />

      <MemberActionModal
        mode={memberModalState.mode}
        member={memberModalState.member}
        departmentName={department.name}
        teamName={team.name}
        availableProjects={availableProjects}
        onClose={() => setMemberModalState({ mode: null, member: null })}
        onSaveMember={(updated) =>
          onUpdateMember(department.id, team.id, updated)
        }
      />
    </div>
  );
};

export default TeamMembersView;

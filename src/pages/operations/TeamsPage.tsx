import { useState } from 'react';
import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import OperationsLayout from '@/features/operations/components/OperationsLayout';
import {
  AVAILABLE_TEAM_PROJECTS,
  EMPLOYEE_DIRECTORY,
  INITIAL_DEPARTMENTS,
} from '@/features/operations/teams/teamsSampleData';
import type { Department, DepartmentTeam, TeamMember } from '@/features/operations/teams/teamsTypes';
import DepartmentsView from '@/features/operations/teams/DepartmentsView';
import DepartmentTeamsView from '@/features/operations/teams/DepartmentTeamsView';
import TeamMembersView from '@/features/operations/teams/TeamMembersView';

interface DepartmentRouteProps {
  departments: Department[];
  onSaveTeam: (departmentId: string, team: DepartmentTeam, isEdit: boolean) => void;
}

const DepartmentRouteView = ({
  departments,
  onSaveTeam,
}: DepartmentRouteProps) => {
  const { departmentId } = useParams<{ departmentId: string }>();
  const navigate = useNavigate();

  const department = departments.find((dept) => dept.id === departmentId);
  if (!department) {
    return <Navigate to="/operations/teams" replace />;
  }

  return (
    <DepartmentTeamsView
      department={department}
      directory={EMPLOYEE_DIRECTORY}
      availableProjects={AVAILABLE_TEAM_PROJECTS}
      onBackToDepartments={() => navigate('/operations/teams')}
      onSelectTeam={(teamId) =>
        navigate(`/operations/teams/${department.id}/${teamId}`)
      }
      onSaveTeam={onSaveTeam}
    />
  );
};

interface TeamMembersRouteProps {
  departments: Department[];
  onAddMembers: (departmentId: string, teamId: string, members: TeamMember[]) => void;
  onAssignProjects: (departmentId: string, teamId: string, projects: string[]) => void;
  onUpdateMember: (departmentId: string, teamId: string, updated: TeamMember) => void;
  onToggleMemberStatus: (departmentId: string, teamId: string, memberId: string) => void;
  onRemoveMember: (departmentId: string, teamId: string, memberId: string) => void;
}

const TeamMembersRouteView = ({
  departments,
  onAddMembers,
  onAssignProjects,
  onUpdateMember,
  onToggleMemberStatus,
  onRemoveMember,
}: TeamMembersRouteProps) => {
  const { departmentId, teamId } = useParams<{
    departmentId: string;
    teamId: string;
  }>();
  const navigate = useNavigate();

  const department = departments.find((dept) => dept.id === departmentId);
  const team = department?.teams.find((t) => t.id === teamId);

  if (!department || !team) {
    return <Navigate to="/operations/teams" replace />;
  }

  return (
    <TeamMembersView
      department={department}
      team={team}
      directory={EMPLOYEE_DIRECTORY}
      availableProjects={AVAILABLE_TEAM_PROJECTS}
      onBackToDepartments={() => navigate('/operations/teams')}
      onBackToDepartment={() => navigate(`/operations/teams/${department.id}`)}
      onAddMembers={onAddMembers}
      onAssignProjects={onAssignProjects}
      onUpdateMember={onUpdateMember}
      onToggleMemberStatus={onToggleMemberStatus}
      onRemoveMember={onRemoveMember}
    />
  );
};

const TeamsPage = () => {
  const navigate = useNavigate();
  const [departments, setDepartments] = useState<Department[]>(
    INITIAL_DEPARTMENTS
  );

  const handleAddDepartment = (department: Department) => {
    setDepartments((prev) => [...prev, department]);
    toast.info(
      `Preview only — added department "${department.name}" locally; changes were not saved.`
    );
  };

  const handleSaveTeam = (
    departmentId: string,
    savedTeam: DepartmentTeam,
    isEdit: boolean
  ) => {
    setDepartments((prev) =>
      prev.map((dept) => {
        if (dept.id !== departmentId) return dept;
        return {
          ...dept,
          teams: isEdit
            ? dept.teams.map((t) => (t.id === savedTeam.id ? savedTeam : t))
            : [...dept.teams, savedTeam],
        };
      })
    );
    toast.info(
      isEdit
        ? `Preview only — updated "${savedTeam.name}" locally; changes were not saved.`
        : `Preview only — added "${savedTeam.name}" locally; changes were not saved.`
    );
  };

  const updateTeamInDepartment = (
    departmentId: string,
    teamId: string,
    updater: (team: DepartmentTeam) => DepartmentTeam
  ) => {
    setDepartments((prev) =>
      prev.map((dept) =>
        dept.id === departmentId
          ? {
              ...dept,
              teams: dept.teams.map((t) => (t.id === teamId ? updater(t) : t)),
            }
          : dept
      )
    );
  };

  const handleAddMembers = (
    departmentId: string,
    teamId: string,
    newMembers: TeamMember[]
  ) => {
    updateTeamInDepartment(departmentId, teamId, (team) => ({
      ...team,
      members: [...team.members, ...newMembers],
    }));
    toast.info(
      `Preview only — added ${newMembers.length} member(s) locally; changes were not saved.`
    );
  };

  const handleAssignProjects = (
    departmentId: string,
    teamId: string,
    projects: string[]
  ) => {
    updateTeamInDepartment(departmentId, teamId, (team) => ({
      ...team,
      assignedProjects: projects,
    }));
    toast.info(
      'Preview only — updated team project assignments locally; changes were not saved.'
    );
  };

  const handleUpdateMember = (
    departmentId: string,
    teamId: string,
    updated: TeamMember
  ) => {
    updateTeamInDepartment(departmentId, teamId, (team) => ({
      ...team,
      members: team.members.map((m) => (m.id === updated.id ? updated : m)),
    }));
    toast.info(
      `Preview only — updated ${updated.name} locally; changes were not saved.`
    );
  };

  const handleToggleMemberStatus = (
    departmentId: string,
    teamId: string,
    memberId: string
  ) => {
    updateTeamInDepartment(departmentId, teamId, (team) => ({
      ...team,
      members: team.members.map((m) =>
        m.id === memberId
          ? { ...m, status: m.status === 'Active' ? 'Inactive' : 'Active' }
          : m
      ),
    }));
  };

  const handleRemoveMember = (
    departmentId: string,
    teamId: string,
    memberId: string
  ) => {
    updateTeamInDepartment(departmentId, teamId, (team) => ({
      ...team,
      members: team.members.filter((m) => m.id !== memberId),
    }));
    toast.info(
      'Preview only — removed member from team locally; changes were not saved.'
    );
  };

  return (
    <OperationsLayout>
      <Routes>
        <Route
          index
          element={
            <DepartmentsView
              departments={departments}
              directory={EMPLOYEE_DIRECTORY}
              availableProjects={AVAILABLE_TEAM_PROJECTS}
              onSelectDepartment={(departmentId) =>
                navigate(`/operations/teams/${departmentId}`)
              }
              onAddDepartment={handleAddDepartment}
            />
          }
        />
        <Route
          path=":departmentId"
          element={
            <DepartmentRouteView
              departments={departments}
              onSaveTeam={handleSaveTeam}
            />
          }
        />
        <Route
          path=":departmentId/:teamId"
          element={
            <TeamMembersRouteView
              departments={departments}
              onAddMembers={handleAddMembers}
              onAssignProjects={handleAssignProjects}
              onUpdateMember={handleUpdateMember}
              onToggleMemberStatus={handleToggleMemberStatus}
              onRemoveMember={handleRemoveMember}
            />
          }
        />
        <Route path="*" element={<Navigate to="/operations/teams" replace />} />
      </Routes>
    </OperationsLayout>
  );
};

export default TeamsPage;

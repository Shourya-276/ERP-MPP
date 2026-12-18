import type {
  Department,
  DepartmentTeam,
  DirectoryEmployee,
  DraftTeamInput,
  TeamEntityStatus,
  TeamMember,
} from './teamsTypes';

/** Total number of members summed across all teams in a department. */
export function getDepartmentMemberCount(department: Department): number {
  return department.teams.reduce((sum, team) => sum + team.members.length, 0);
}

/** Human-readable member count label, matching singular/plural rules. */
export function formatMemberCount(count: number): string {
  return `${count} ${count === 1 ? 'member' : 'members'}`;
}

/** Filters team members by search query, assigned project, and status. */
export function filterTeamMembers(
  members: TeamMember[],
  searchQuery: string,
  projectFilter: string,
  statusFilter: 'All' | TeamEntityStatus
): TeamMember[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return members.filter((member) => {
    if (statusFilter !== 'All' && member.status !== statusFilter) {
      return false;
    }

    if (
      projectFilter !== 'All' &&
      !member.assignedProjects.includes(projectFilter)
    ) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      member.name.toLowerCase().includes(normalizedQuery) ||
      member.email.toLowerCase().includes(normalizedQuery) ||
      member.role.toLowerCase().includes(normalizedQuery)
    );
  });
}

/** Converts a directory employee into a TeamMember record. */
export function buildMemberFromEmployee(
  employee: DirectoryEmployee,
  assignedProjects: string[],
  isLeader = false
): TeamMember {
  return {
    id: `member-${employee.id}-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 6)}`,
    name: employee.name,
    email: employee.email,
    role: isLeader ? 'Team Lead' : employee.defaultRole,
    status: 'Active',
    lastActivity: 'Just now',
    assignedProjects: [...assignedProjects],
  };
}

/** Converts a DraftTeamInput into a populated DepartmentTeam record. */
export function createTeamFromDraft(
  draft: DraftTeamInput,
  directory: DirectoryEmployee[]
): DepartmentTeam {
  const selectedEmployees = draft.memberIds
    .map((id) => directory.find((emp) => emp.id === id))
    .filter((emp): emp is DirectoryEmployee => Boolean(emp));

  const leaderNames =
    draft.teamLeaders.length > 0
      ? draft.teamLeaders
      : selectedEmployees.slice(0, 1).map((e) => e.name);

  const members: TeamMember[] = selectedEmployees.map((employee) =>
    buildMemberFromEmployee(
      employee,
      draft.assignedProjects,
      leaderNames.includes(employee.name)
    )
  );

  // Ensure named team leaders exist in the team member list if picked via directory
  for (const leaderName of leaderNames) {
    if (!members.some((m) => m.name === leaderName)) {
      const emp = directory.find((e) => e.name === leaderName);
      if (emp) {
        members.unshift(
          buildMemberFromEmployee(emp, draft.assignedProjects, true)
        );
      }
    }
  }

  return {
    id: draft.id,
    name: draft.name.trim(),
    status: draft.status,
    teamLeaders: leaderNames,
    assignedProjects: [...draft.assignedProjects],
    members,
  };
}

function escapeCsvValue(value: string): string {
  if (/[",\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

/** Builds an RFC-4180 CSV string for exporting team members. */
export function formatMembersCsv(
  teamName: string,
  departmentName: string,
  teamLeaders: string[],
  members: TeamMember[]
): string {
  const headers = [
    'Team Name',
    'Member Name',
    'Email',
    'Department',
    'Assigned Projects',
    'Team Leader',
    'Role',
    'Status',
    'Last Activity',
  ];

  const leaderLabel = teamLeaders.join('; ') || '-';
  const rows = members.map((m) => [
    teamName,
    m.name,
    m.email,
    departmentName,
    m.assignedProjects.join('; '),
    leaderLabel,
    m.role,
    m.status,
    m.lastActivity,
  ]);

  return [headers, ...rows]
    .map((row) => row.map(escapeCsvValue).join(','))
    .join('\n');
}

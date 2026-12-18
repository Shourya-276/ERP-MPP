import { describe, expect, it } from 'vitest';
import {
  EMPLOYEE_DIRECTORY,
  INITIAL_DEPARTMENTS,
} from '@/features/operations/teams/teamsSampleData';
import {
  createTeamFromDraft,
  filterTeamMembers,
  formatMembersCsv,
  getDepartmentMemberCount,
} from '@/features/operations/teams/teamsUtils';

describe('teamsUtils', () => {
  it('computes total members across all teams in a department', () => {
    const preSales = INITIAL_DEPARTMENTS.find(
      (dept) => dept.id === 'dept-pre-sales'
    );
    expect(preSales).toBeDefined();
    expect(getDepartmentMemberCount(preSales!)).toBe(25);
  });

  it('filters members by search query, project, and status', () => {
    const teamAlpha = INITIAL_DEPARTMENTS[0].teams[0];

    expect(
      filterTeamMembers(teamAlpha.members, 'rajesh', 'All', 'All')
    ).toHaveLength(1);

    expect(
      filterTeamMembers(teamAlpha.members, '', 'All', 'Inactive')
    ).toHaveLength(1);

    expect(
      filterTeamMembers(teamAlpha.members, '', 'Prime Residency', 'Active')
        .length
    ).toBeGreaterThan(0);
  });

  it('builds a DepartmentTeam from draft inputs including team leader role', () => {
    const team = createTeamFromDraft(
      {
        id: 'team-test',
        name: 'Inbound Desk',
        teamLeaders: ['Rajesh Kumar'],
        memberIds: ['emp-rajesh', 'emp-smita'],
        assignedProjects: ['Project Alpha'],
        status: 'Active',
      },
      EMPLOYEE_DIRECTORY
    );

    expect(team.name).toBe('Inbound Desk');
    expect(team.members).toHaveLength(2);
    expect(team.members[0].role).toBe('Team Lead');
    expect(team.members[1].assignedProjects).toEqual(['Project Alpha']);
  });

  it('exports properly escaped CSV rows for team members', () => {
    const teamAlpha = INITIAL_DEPARTMENTS[0].teams[0];
    const csv = formatMembersCsv(
      teamAlpha.name,
      'Pre-Sales',
      teamAlpha.teamLeaders,
      teamAlpha.members.slice(0, 2)
    );
    const lines = csv.split('\n');
    expect(lines).toHaveLength(3);
    expect(lines[0]).toContain('Member Name,Email,Department');
    expect(lines[1]).toContain('Rajesh Kumar');
  });
});

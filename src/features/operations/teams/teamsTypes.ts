export type TeamEntityStatus = 'Active' | 'Inactive';

export type MemberRole =
  | 'Team Lead'
  | 'Manager'
  | 'Senior Executive'
  | 'Executive';

export interface DirectoryEmployee {
  id: string;
  name: string;
  email: string;
  defaultRole: MemberRole;
  roleTitle: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: MemberRole;
  status: TeamEntityStatus;
  lastActivity: string;
  assignedProjects: string[];
}

export interface DepartmentTeam {
  id: string;
  name: string;
  status: TeamEntityStatus;
  teamLeaders: string[];
  assignedProjects: string[];
  members: TeamMember[];
}

export interface Department {
  id: string;
  name: string;
  status: TeamEntityStatus;
  reportingManagers: string[];
  teams: DepartmentTeam[];
}

export interface DraftTeamInput {
  id: string;
  name: string;
  teamLeaders: string[];
  memberIds: string[];
  assignedProjects: string[];
  status: TeamEntityStatus;
}

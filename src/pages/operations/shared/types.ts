export type ProjectStatus = 'Under Construction' | 'Near Possession' | 'Ready';

export type ProjectApprovalStatus = 'Approved' | 'Pending' | 'Unapproved';

export type DocumentStatus = 'Complete' | 'Partial' | 'Missing';

export type DeveloperStatus = 'Approved' | 'Approval Pending' | 'Unapproved';

export interface DeveloperItem {
  id: string;
  name: string;
  remarks: string;
  status: DeveloperStatus;
  documents: DocumentStatus;
  pendingDocs: number;
  subOrganizations?: string[];
}

export interface ProjectRow {
  id: string;
  developerId: string;
  name: string;
  towersLabel: string;
  location: string;
  towers: number;
  units: number;
  configTypes: string[];
  possession: string;
  status: ProjectStatus;
  approvalStatus: ProjectApprovalStatus;
  documents: DocumentStatus;
  lastUpdated: string;
}

export interface ProjectWithDeveloper extends ProjectRow {
  developer: string;
}

export interface SummaryCardItem {
  id: string;
  title: string;
  approved: number;
  pending: number;
  unapproved: number;
  accent: 'purple' | 'blue' | 'teal';
}

export type DeveloperStatus = 'Approved' | 'Approval Pending' | 'Unapproved';

export type DeveloperDocumentStatus = 'Complete' | 'Partial' | 'Missing';

export type DeveloperProjectStatus =
  | 'Under Construction'
  | 'Near Possession'
  | 'Ready';

export interface DeveloperItem {
  id: string;
  name: string;
  remarks: string;
  status: DeveloperStatus;
  documents: DeveloperDocumentStatus;
  pendingDocs: number;
}

export interface DeveloperProjectItem {
  id: string;
  developerId: string;
  name: string;
  towersLabel: string;
  location: string;
  units: number;
  configTypes: string[];
  possession: string;
  status: DeveloperProjectStatus;
  documents: DeveloperDocumentStatus;
}

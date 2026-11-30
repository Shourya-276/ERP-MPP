export type ProjectStatus = 'Under Construction' | 'Near Possession' | 'Ready';

export type DocumentStatus = 'Complete' | 'Partial' | 'Missing';

export interface ProjectRow {
  id: string;
  name: string;
  towersLabel: string;
  developer: string;
  location: string;
  towers: number;
  units: number;
  configTypes: string[];
  possession: string;
  status: ProjectStatus;
  documents: DocumentStatus;
  lastUpdated: string;
}

export interface SummaryCardItem {
  id: string;
  title: string;
  approved: number;
  pending: number;
  unapproved: number;
  accent: 'purple' | 'blue' | 'teal';
}

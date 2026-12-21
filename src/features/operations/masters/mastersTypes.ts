export interface MasterConfigItem {
  id: string;
  label: string;
  enabled: boolean;
}

export interface MasterLabelItem {
  id: string;
  label: string;
}

export interface LocationHierarchyState {
  countries: string[];
  statesByCountry: Record<string, string[]>;
  citiesByState: Record<string, string[]>;
  selectedCountry: string;
  selectedState: string;
  selectedCity: string;
}

export type TowerNamingMode = 'alphabetical' | 'numeric' | 'custom';

export interface TowerNamingConfig {
  mode: TowerNamingMode;
  customPattern: string;
}

export interface DocumentTemplateItem {
  id: string;
  name: string;
  expiryTracking: boolean;
  mandatory: boolean;
  templateFileName: string | null;
}

export type PermissionKey = 'read' | 'write' | 'approve';

export interface RolePermissionItem {
  id: string;
  roleName: string;
  permissions: Record<PermissionKey, boolean>;
}

export interface CustomMasterSection {
  id: string;
  title: string;
  purpose: string;
  items: MasterConfigItem[];
}

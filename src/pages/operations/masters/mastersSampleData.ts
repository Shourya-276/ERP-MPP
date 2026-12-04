import type {
  DocumentTemplateItem,
  LocationHierarchyState,
  MasterConfigItem,
  MasterLabelItem,
  RolePermissionItem,
  TowerNamingConfig,
} from './mastersTypes';

export const INITIAL_UNIT_CONFIGURATIONS: MasterConfigItem[] = [
  { id: 'unit-1rk', label: '1 RK', enabled: true },
  { id: 'unit-1bhk', label: '1 BHK', enabled: true },
  { id: 'unit-1-5bhk', label: '1.5 BHK', enabled: true },
  { id: 'unit-2bhk', label: '2 BHK', enabled: true },
  { id: 'unit-2-5bhk', label: '2.5 BHK', enabled: true },
  { id: 'unit-3bhk', label: '3 BHK', enabled: true },
  { id: 'unit-jodi', label: 'Jodi', enabled: true },
];

export const INITIAL_PARKING_CATEGORIES: MasterLabelItem[] = [
  { id: 'park-cat-regular', label: 'Regular' },
  { id: 'park-cat-premium', label: 'Premium' },
];

export const INITIAL_PARKING_TYPES: MasterLabelItem[] = [
  { id: 'park-type-covered', label: 'Covered' },
  { id: 'park-type-basement', label: 'Basement' },
  { id: 'park-type-stack', label: 'Stack' },
  { id: 'park-type-puzzle', label: 'Puzzle' },
  { id: 'park-type-lift', label: 'Lift' },
];

export const INITIAL_LOCATION_HIERARCHY: LocationHierarchyState = {
  countries: ['India', 'United Arab Emirates'],
  statesByCountry: {
    India: ['Maharashtra', 'Karnataka', 'Gujarat'],
    'United Arab Emirates': ['Dubai', 'Abu Dhabi'],
  },
  citiesByState: {
    Maharashtra: ['Mumbai', 'Pune', 'Thane', 'Navi Mumbai'],
    Karnataka: ['Bengaluru', 'Mysuru'],
    Gujarat: ['Ahmedabad', 'Surat'],
    Dubai: ['Dubai'],
    'Abu Dhabi': ['Abu Dhabi'],
  },
  selectedCountry: 'India',
  selectedState: 'Maharashtra',
  selectedCity: 'Mumbai',
};

export const INITIAL_AMENITIES: MasterConfigItem[] = [
  { id: 'amenity-pool', label: 'Swimming Pool', enabled: true },
  { id: 'amenity-gym', label: 'Gym', enabled: true },
  { id: 'amenity-clubhouse', label: 'Clubhouse', enabled: true },
  { id: 'amenity-garden', label: 'Garden', enabled: true },
  { id: 'amenity-play-area', label: "Children's Play Area", enabled: true },
  { id: 'amenity-jogging', label: 'Jogging Track', enabled: true },
  { id: 'amenity-rooftop', label: 'Rooftop Deck', enabled: true },
  { id: 'amenity-indoor-games', label: 'Indoor Games', enabled: true },
  { id: 'amenity-security', label: 'Security System', enabled: true },
  { id: 'amenity-cctv', label: 'CCTV', enabled: true },
];

export const INITIAL_VIEW_TYPES: MasterLabelItem[] = [
  { id: 'view-garden', label: 'Garden View' },
  { id: 'view-road', label: 'Road View' },
  { id: 'view-sea', label: 'Sea View' },
  { id: 'view-amenity', label: 'Amenity View' },
];

export const INITIAL_CONSTRUCTION_STATUSES: MasterLabelItem[] = [
  { id: 'status-under-construction', label: 'Under Construction' },
  { id: 'status-near-possession', label: 'Near Possession' },
  { id: 'status-ready', label: 'Ready' },
];

export const INITIAL_TOWER_NAMING: TowerNamingConfig = {
  mode: 'alphabetical',
  customPattern: '',
};

export const INITIAL_DOCUMENT_TEMPLATES: DocumentTemplateItem[] = [
  {
    id: 'tpl-rera',
    name: 'RERA Certificate',
    expiryTracking: false,
    mandatory: true,
    templateFileName: null,
  },
  {
    id: 'tpl-cc',
    name: 'Commencement Certificate',
    expiryTracking: false,
    mandatory: true,
    templateFileName: null,
  },
  {
    id: 'tpl-draft-agreement',
    name: 'Draft Agreement',
    expiryTracking: false,
    mandatory: true,
    templateFileName: null,
  },
  {
    id: 'tpl-sanction',
    name: 'Sanction Letter',
    expiryTracking: false,
    mandatory: true,
    templateFileName: null,
  },
  {
    id: 'tpl-oc',
    name: 'Occupation Certificate',
    expiryTracking: false,
    mandatory: true,
    templateFileName: null,
  },
  {
    id: 'tpl-other-legal',
    name: 'Other Legal Documents',
    expiryTracking: false,
    mandatory: true,
    templateFileName: null,
  },
];

export const INITIAL_ROLE_PERMISSIONS: RolePermissionItem[] = [
  {
    id: 'role-sales-exec',
    roleName: 'Sales Executive',
    permissions: { read: false, write: false, approve: false },
  },
  {
    id: 'role-sales-manager',
    roleName: 'Sales Manager',
    permissions: { read: false, write: false, approve: false },
  },
  {
    id: 'role-sales-head',
    roleName: 'Sales Head',
    permissions: { read: false, write: false, approve: false },
  },
  {
    id: 'role-channel-partner',
    roleName: 'Channel Partner',
    permissions: { read: false, write: false, approve: false },
  },
  {
    id: 'role-operational-manager',
    roleName: 'Operational Manager',
    permissions: { read: false, write: false, approve: false },
  },
];

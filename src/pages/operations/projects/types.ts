export type ProjectTypeOption = 'Standalone' | 'Complex' | 'Township';

export type ProjectCategoryOption =
  | 'Residential'
  | 'Commercial'
  | 'Retail'
  | 'Commercial + Residential'
  | 'Retail + Residential'
  | 'Retail + Commercial';

export interface ProjectBasicInfoState {
  projectName: string;
  reraRegisteredName: string;
  developerId: string;
  subOrganization: string;
  projectType: ProjectTypeOption;
  projectCategory: ProjectCategoryOption;
  location: string;
  sublocation: string;
  pincode: string;
  coordinates: string;
  totalLandParcel: string;
  sanctionedBuiltUpArea: string;
  permissibleBuiltUpArea: string;
}

export const INITIAL_PROJECT_BASIC_INFO: ProjectBasicInfoState = {
  projectName: '',
  reraRegisteredName: '',
  developerId: '',
  subOrganization: '',
  projectType: 'Standalone',
  projectCategory: 'Residential',
  location: '',
  sublocation: '',
  pincode: '',
  coordinates: '',
  totalLandParcel: '',
  sanctionedBuiltUpArea: '',
  permissibleBuiltUpArea: '',
};

export interface ReraDetailsState {
  reraNumber: string;
  reraPossessionTimeline: string;
  landAuthority: string;
}

export const INITIAL_RERA_DETAILS: ReraDetailsState = {
  reraNumber: '',
  reraPossessionTimeline: '',
  landAuthority: '',
};

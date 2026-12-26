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
  projectType: 'Township',
  projectCategory: 'Residential',
  location: '',
  sublocation: '',
  pincode: '',
  coordinates: '',
  totalLandParcel: '',
  sanctionedBuiltUpArea: '',
  permissibleBuiltUpArea: '',
};

export interface ReraFileSelection {
  fileName: string | null;
  fileUrl: string | null;
}

export interface TownshipTowerReraEntry {
  id: string;
  towerName: string;
  wings: string;
  towerReraNumber: string;
  reraPossessionTimeline: string;
  certificateFile: ReraFileSelection;
  scannerJpgFile: ReraFileSelection;
  reraNumberText: string;
}

export function createEmptyTownshipTowerRera(id?: string): TownshipTowerReraEntry {
  return {
    id: id ?? `tower-rera-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    towerName: '',
    wings: '',
    towerReraNumber: '',
    reraPossessionTimeline: '',
    certificateFile: { fileName: null, fileUrl: null },
    scannerJpgFile: { fileName: null, fileUrl: null },
    reraNumberText: '',
  };
}

export interface ReraDetailsState {
  reraNumber: string;
  reraPossessionTimeline: string;
  landAuthority: string;
  certificateFile: ReraFileSelection;
  scannerJpgFile: ReraFileSelection;
  reraNumberText: string;
  townshipTowers: TownshipTowerReraEntry[];
}

export const INITIAL_RERA_DETAILS: ReraDetailsState = {
  reraNumber: '',
  reraPossessionTimeline: '',
  landAuthority: '',
  certificateFile: { fileName: null, fileUrl: null },
  scannerJpgFile: { fileName: null, fileUrl: null },
  reraNumberText: '',
  townshipTowers: [createEmptyTownshipTowerRera('tower-rera-1')],
};

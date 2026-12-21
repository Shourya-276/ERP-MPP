export interface WingConfig {
  id: string;
  name: string;
  floors: string;
  hasBasement: boolean;
  basementFloors: string;
  hasPodium: boolean;
  podiumFloors: string;
  totalUnits: string;
  developerUnits: string;
  sellableUnits: string;
  tenantUnits: string;
  commercialUnits: string;
  retailUnits: string;
  refugeFloorsCount: string;
  refugeFloors: string;
  configurationsOffered: string;
  totalCarParking: string;
  regularCarParking: string;
  premiumCarParking: string;
  builtUpArea: string;
  superBuiltUpArea: string;
}

export interface TowerConfig {
  id: string;
  name: string;
  reraNumber: string;
  wings: WingConfig[];
}

export interface SeriesRow {
  id: string;
  buildingName: string;
  configuration: string;
  carpetArea: string;
  apartments: string;
}

export interface ScaleStructureState {
  towers: TowerConfig[];
  activeTowerId: string;
  standaloneWing: WingConfig;
  series: SeriesRow[];
}

export function createEmptyWing(name: string): WingConfig {
  return {
    id: `wing-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    floors: '0',
    hasBasement: true,
    basementFloors: '0',
    hasPodium: true,
    podiumFloors: '0',
    totalUnits: '0',
    developerUnits: '0',
    sellableUnits: '0',
    tenantUnits: '0',
    commercialUnits: '0',
    retailUnits: '0',
    refugeFloorsCount: '0',
    refugeFloors: '',
    configurationsOffered: '',
    totalCarParking: '0',
    regularCarParking: '0',
    premiumCarParking: '0',
    builtUpArea: '0',
    superBuiltUpArea: '0',
  };
}

export const INITIAL_SCALE_STRUCTURE: ScaleStructureState = {
  towers: [
    {
      id: 'tower-a',
      name: 'Tower A',
      reraNumber: '',
      wings: [createEmptyWing('Wing 1'), createEmptyWing('Wing 2')],
    },
    {
      id: 'tower-b',
      name: 'Tower B',
      reraNumber: '',
      wings: [createEmptyWing('Wing 1')],
    },
    {
      id: 'tower-c',
      name: 'Tower C',
      reraNumber: '',
      wings: [createEmptyWing('Wing 1')],
    },
  ],
  activeTowerId: 'tower-a',
  standaloneWing: createEmptyWing('Building 1'),
  series: [
    {
      id: 'series-1',
      buildingName: 'Tower A and B',
      configuration: '2BHK',
      carpetArea: '460, 345',
      apartments: '20',
    },
    {
      id: 'series-2',
      buildingName: 'Tower A - Wing 1',
      configuration: '1BHK',
      carpetArea: '260',
      apartments: '20',
    },
    {
      id: 'series-3',
      buildingName: 'Tower B - Wing 1',
      configuration: '1BHK',
      carpetArea: '460',
      apartments: '30',
    },
  ],
};

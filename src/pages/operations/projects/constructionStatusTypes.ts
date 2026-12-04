export type ConstructionStatusOption =
  | 'Under Construction'
  | 'Near Possession'
  | 'Ready'
  | 'On Hold';

export type ConstructionStageOption =
  | 'Excavation'
  | 'Plinth'
  | 'Slab'
  | 'Brickwork'
  | 'Plaster'
  | 'Finishing'
  | 'Complete';

export interface FloorProgressRow {
  id: string;
  floorRange: string;
  stage: ConstructionStageOption | '';
  completion: number;
  lastUpdated: string;
  notes: string;
}

export interface WingConstructionState {
  status: ConstructionStatusOption;
  rows: FloorProgressRow[];
}

export interface ConstructionStatusState {
  activeTowerId: string;
  wingStates: Record<string, WingConstructionState>;
}

export const CONSTRUCTION_STATUS_OPTIONS: ConstructionStatusOption[] = [
  'Under Construction',
  'Near Possession',
  'Ready',
  'On Hold',
];

export const CONSTRUCTION_STAGE_OPTIONS: ConstructionStageOption[] = [
  'Excavation',
  'Plinth',
  'Slab',
  'Brickwork',
  'Plaster',
  'Finishing',
  'Complete',
];

export function createDefaultWingConstruction(
  status: ConstructionStatusOption = 'Under Construction'
): WingConstructionState {
  return {
    status,
    rows: [
      {
        id: 'floor-1',
        floorRange: 'Ground - 5',
        stage: 'Slab',
        completion: 60,
        lastUpdated: '14/08/2025',
        notes: '',
      },
      {
        id: 'floor-2',
        floorRange: '',
        stage: '',
        completion: 0,
        lastUpdated: '18/09/2025',
        notes: '',
      },
    ],
  };
}

export const INITIAL_CONSTRUCTION_STATUS: ConstructionStatusState = {
  activeTowerId: 'tower-a',
  wingStates: {},
};

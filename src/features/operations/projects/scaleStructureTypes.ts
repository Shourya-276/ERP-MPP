export interface SeriesRow {
  id: string;
  buildingName: string;
  configuration: string;
  carpetArea: string;
  floorStart?: number | null;
  floorEnd?: number | null;
  apartments: string;
}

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
  series: SeriesRow[];
}

export interface TowerConfig {
  id: string;
  name: string;
  reraNumber: string;
  wings: WingConfig[];
}

export interface ScaleStructureState {
  towers: TowerConfig[];
  activeTowerId: string;
  standaloneWing: WingConfig;
  series: SeriesRow[];
}

export function formatFloorRange(
  start?: number | null,
  end?: number | null
): string {
  if (start == null && end == null) return '';
  const from = start ?? end!;
  const to = end ?? start!;
  if (from === to) return `Floor ${from}`;
  const low = Math.min(from, to);
  const high = Math.max(from, to);
  return `Floor ${low} to ${high}`;
}

export function formatSeriesColumnSummary(row: SeriesRow): string {
  const parts: string[] = [];
  const area = row.carpetArea.trim();
  if (area) {
    parts.push(`${area} Sqmt`);
  }
  const range = formatFloorRange(row.floorStart, row.floorEnd);
  if (range) {
    parts.push(range);
  }
  return parts.length > 0 ? parts.join(' • ') : '-';
}

export function flattenAllWingSeries(
  towers: TowerConfig[],
  standaloneWing: WingConfig,
  isStandalone: boolean
): SeriesRow[] {
  if (isStandalone) {
    return standaloneWing.series.map((row) => ({
      ...row,
      buildingName: standaloneWing.name || 'Building 1',
    }));
  }

  return towers.flatMap((tower) =>
    tower.wings.flatMap((wing, wingIdx) => {
      const label = `${tower.name} - ${wing.name?.trim() || `Wing ${wingIdx + 1}`}`;
      return wing.series.map((row) => ({
        ...row,
        buildingName: label,
      }));
    })
  );
}

export function createEmptySeriesRow(id?: string): SeriesRow {
  return {
    id: id ?? `series-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    buildingName: '',
    configuration: '',
    carpetArea: '',
    floorStart: null,
    floorEnd: null,
    apartments: '0',
  };
}

export function createEmptyWing(
  name: string,
  initialSeries: SeriesRow[] = []
): WingConfig {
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
    series: initialSeries,
  };
}

const INITIAL_TOWER_A_WING_1_SERIES: SeriesRow[] = [
  {
    id: 'series-2',
    buildingName: 'Tower A - Wing 1',
    configuration: '1BHK',
    carpetArea: '260',
    floorStart: null,
    floorEnd: null,
    apartments: '20',
  },
];

const INITIAL_TOWER_B_WING_1_SERIES: SeriesRow[] = [
  {
    id: 'series-3',
    buildingName: 'Tower B - Wing 1',
    configuration: '1BHK',
    carpetArea: '460',
    floorStart: null,
    floorEnd: null,
    apartments: '30',
  },
];

const INITIAL_TOWERS: TowerConfig[] = [
  {
    id: 'tower-a',
    name: 'Tower A',
    reraNumber: '',
    wings: [
      createEmptyWing('Wing 1', INITIAL_TOWER_A_WING_1_SERIES),
      createEmptyWing('Wing 2'),
    ],
  },
  {
    id: 'tower-b',
    name: 'Tower B',
    reraNumber: '',
    wings: [createEmptyWing('Wing 1', INITIAL_TOWER_B_WING_1_SERIES)],
  },
  {
    id: 'tower-c',
    name: 'Tower C',
    reraNumber: '',
    wings: [createEmptyWing('Wing 1')],
  },
];

const INITIAL_STANDALONE_WING = createEmptyWing('Building 1');

export const INITIAL_SCALE_STRUCTURE: ScaleStructureState = {
  towers: INITIAL_TOWERS,
  activeTowerId: 'tower-a',
  standaloneWing: INITIAL_STANDALONE_WING,
  series: flattenAllWingSeries(INITIAL_TOWERS, INITIAL_STANDALONE_WING, false),
};

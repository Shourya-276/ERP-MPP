export type InventoryCardTone = 'green' | 'red' | 'yellow' | 'purple' | 'gray';

export interface InventorySeriesCard {
  id: string;
  title: string;
  unitCode: string;
  config: string;
  carpetArea: string;
  unitsPerFloor: number;
  tone: InventoryCardTone;
}

export interface InventoryFloor {
  id: string;
  name: string;
  kind: 'Typical' | 'Refuge' | 'Ground' | 'Podium' | 'Basement';
  cards: InventorySeriesCard[];
}

export interface InventoryState {
  activeTowerId: string;
  activeWingId: string;
  floorsByWing: Record<string, InventoryFloor[]>;
}

export function createDefaultInventoryFloors(): InventoryFloor[] {
  return [
    {
      id: 'floor-22',
      name: 'Floor 22',
      kind: 'Typical',
      cards: [
        {
          id: 'f22-1',
          title: 'Series 1',
          unitCode: 'A-2201',
          config: '2BHK',
          carpetArea: '650 sq ft',
          unitsPerFloor: 1,
          tone: 'green',
        },
        {
          id: 'f22-2',
          title: 'Series 2',
          unitCode: 'A-2202',
          config: '3BHK',
          carpetArea: '900 sq ft',
          unitsPerFloor: 1,
          tone: 'red',
        },
        {
          id: 'f22-3',
          title: 'Series 2',
          unitCode: 'A-2203',
          config: '3BHK',
          carpetArea: '900 sq ft',
          unitsPerFloor: 1,
          tone: 'red',
        },
      ],
    },
    {
      id: 'floor-21',
      name: 'Floor 21',
      kind: 'Typical',
      cards: [
        {
          id: 'f21-1',
          title: 'Series 1',
          unitCode: 'A-2101',
          config: '2BHK',
          carpetArea: '650 sq ft',
          unitsPerFloor: 1,
          tone: 'green',
        },
        {
          id: 'f21-2',
          title: 'Series 3',
          unitCode: 'A-2102',
          config: '3BHK',
          carpetArea: '900 sq ft',
          unitsPerFloor: 1,
          tone: 'yellow',
        },
        {
          id: 'f21-3',
          title: 'Series 1',
          unitCode: 'A-2103',
          config: '1BHK',
          carpetArea: '450 sq ft',
          unitsPerFloor: 1,
          tone: 'green',
        },
      ],
    },
    {
      id: 'floor-20',
      name: 'Floor 20',
      kind: 'Refuge',
      cards: [
        {
          id: 'f20-1',
          title: 'Refuge Area',
          unitCode: 'Refuge-20',
          config: 'Common',
          carpetArea: '2000 sq ft',
          unitsPerFloor: 0,
          tone: 'purple',
        },
      ],
    },
    {
      id: 'floor-19',
      name: 'Floor 19',
      kind: 'Typical',
      cards: [
        {
          id: 'f19-1',
          title: 'Series 2',
          unitCode: 'A-1901',
          config: '2BHK',
          carpetArea: '650 sq ft',
          unitsPerFloor: 1,
          tone: 'red',
        },
        {
          id: 'f19-2',
          title: 'Series 1',
          unitCode: 'A-1902',
          config: '3BHK',
          carpetArea: '900 sq ft',
          unitsPerFloor: 1,
          tone: 'green',
        },
      ],
    },
    {
      id: 'floor-18',
      name: 'Floor 18',
      kind: 'Typical',
      cards: [
        {
          id: 'f18-1',
          title: 'Series 1',
          unitCode: 'A-1801',
          config: '2BHK',
          carpetArea: '650 sq ft',
          unitsPerFloor: 1,
          tone: 'green',
        },
        {
          id: 'f18-2',
          title: 'Series 4',
          unitCode: 'A-1802',
          config: '1BHK',
          carpetArea: '450 sq ft',
          unitsPerFloor: 1,
          tone: 'gray',
        },
      ],
    },
    {
      id: 'floor-ground',
      name: 'Ground Floor',
      kind: 'Ground',
      cards: [
        {
          id: 'fg-1',
          title: 'Commercial A',
          unitCode: 'G-01',
          config: 'Shop',
          carpetArea: '1200 sq ft',
          unitsPerFloor: 1,
          tone: 'green',
        },
      ],
    },
    {
      id: 'floor-podium',
      name: 'Podium',
      kind: 'Podium',
      cards: [
        {
          id: 'fp-1',
          title: 'Parking Area',
          unitCode: 'P-01',
          config: 'Parking',
          carpetArea: '5000 sq ft',
          unitsPerFloor: 1,
          tone: 'gray',
        },
      ],
    },
    {
      id: 'floor-b1',
      name: 'Basement 1',
      kind: 'Basement',
      cards: [
        {
          id: 'fb1-1',
          title: 'Parking B1',
          unitCode: 'B1-01',
          config: 'Parking',
          carpetArea: '4500 sq ft',
          unitsPerFloor: 1,
          tone: 'gray',
        },
      ],
    },
    {
      id: 'floor-b2',
      name: 'Basement 2',
      kind: 'Basement',
      cards: [
        {
          id: 'fb2-1',
          title: 'Parking B2',
          unitCode: 'B2-01',
          config: 'Parking',
          carpetArea: '4500 sq ft',
          unitsPerFloor: 1,
          tone: 'gray',
        },
      ],
    },
  ];
}

export const INITIAL_INVENTORY_STATE: InventoryState = {
  activeTowerId: 'tower-a',
  activeWingId: '',
  floorsByWing: {},
};

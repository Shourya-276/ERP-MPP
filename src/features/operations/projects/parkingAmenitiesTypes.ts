export interface ParkingTypeOption {
  id: string;
  name: string;
  price: string;
}

export interface ParkingCategoryConfig {
  enabled: boolean;
  selectedTypeIds: string[];
  count: string;
}

export interface WingParkingConfig {
  regular: ParkingCategoryConfig;
  premium: ParkingCategoryConfig;
}

export interface ParkingAmenitiesState {
  activeTowerId: string;
  parkingTypes: ParkingTypeOption[];
  wingParkings: Record<string, WingParkingConfig>;
  selectedAmenities: string[];
}

export const DEFAULT_PARKING_TYPES: ParkingTypeOption[] = [
  { id: 'basement', name: 'Basement', price: '₹1,00,000' },
  { id: 'puzzle', name: 'Puzzle', price: '₹90,000' },
  { id: 'podium', name: 'Podium', price: '₹80,000' },
  { id: 'open', name: 'Open', price: '₹70,000' },
  { id: 'tower', name: 'Tower', price: '₹1,20,000' },
  { id: 'lift', name: 'Lift', price: '₹1,30,000' },
];

export const DEFAULT_AMENITIES: string[] = [
  'Earthquake Resistant',
  '24/7 Security',
  'Gymnasium',
  'Jogging Track',
  '24/7 Surveillance',
  'Swimming Pool',
  'Club House',
  "Children's Play Area",
  'Landscaped Garden',
  'Power Backup',
  'Rainwater Harvesting',
  'Solar Panels',
  'Indoor Games Room',
  'Senior Citizen Area',
  'Yoga Room',
];

export function createDefaultWingParking(): WingParkingConfig {
  return {
    regular: {
      enabled: true,
      selectedTypeIds: ['lift', 'puzzle', 'tower', 'podium', 'basement'],
      count: '30',
    },
    premium: {
      enabled: true,
      selectedTypeIds: ['lift', 'puzzle', 'tower', 'podium'],
      count: '10',
    },
  };
}

export const INITIAL_PARKING_AMENITIES: ParkingAmenitiesState = {
  activeTowerId: 'tower-a',
  parkingTypes: DEFAULT_PARKING_TYPES,
  wingParkings: {},
  selectedAmenities: [
    'Earthquake Resistant',
    '24/7 Security',
    'Gymnasium',
    'Jogging Track',
    '24/7 Surveillance',
  ],
};

export interface TlBookingStatItem {
  id: string;
  label: string;
  value: string;
  percent: number;
  iconBg: string;
  barColor: string;
  iconColor: string;
  iconType: 'hourglass' | 'approved' | 'unapproved' | 'rejected';
}

export interface TlProjectProgressCardItem {
  id: string;
  label: string;
  value: string;
  subValue?: string;
  percent: number;
  iconBg: string;
  barColor: string;
  iconColor: string;
  iconType: 'home' | 'car' | 'building' | 'percent' | 'eye' | 'pin';
  hasViewMore?: boolean;
}

export const TL_DEVELOPER_OPTIONS = [
  'Swastik Realtors',
  'Suvasya Builders & Developers LLP',
  'Swastik Homes',
  'Swastik Manthan JV',
] as const;

export const TL_BUILDING_OPTIONS = [
  'Main Building',
  'Tower A',
  'Tower B',
] as const;

export const TL_PROJECT_BOOKING_STATS: TlBookingStatItem[] = [
  { id: 'pending', label: 'Pending Bookings', value: '25', percent: 45, iconBg: '#93C5FD', barColor: '#2563EB', iconColor: '#1D4ED8', iconType: 'hourglass' },
  { id: 'approved', label: 'Approved Bookings', value: '49', percent: 62, iconBg: '#6EE7B7', barColor: '#059669', iconColor: '#047857', iconType: 'approved' },
  { id: 'unapproved', label: 'Unapproved Bookings', value: '76', percent: 72, iconBg: '#C4B5FD', barColor: '#7C3AED', iconColor: '#6D28D9', iconType: 'unapproved' },
  { id: 'rejected', label: 'Rejected Bookings', value: '5', percent: 24, iconBg: '#FD7474', barColor: '#DC2626', iconColor: '#991B1B', iconType: 'rejected' },
];

export const TL_PROJECT_PROGRESS_ROWS: TlProjectProgressCardItem[][] = [
  [
    { id: 'units', label: 'Available Units', value: '129', subValue: '/ 205', percent: 63, iconBg: '#FFD3BA', barColor: '#FF6900', iconColor: '#EA580C', iconType: 'home' },
    { id: 'parking', label: 'Available Parking', value: '82', subValue: '/ 205', percent: 40, iconBg: '#CFE76E', barColor: '#79B600', iconColor: '#4D7C0F', iconType: 'car' },
  ],
  [
    { id: 'slab', label: 'Slab Completed', value: '63%', percent: 63, iconBg: '#E7A26E', barColor: '#B67300', iconColor: '#92400E', iconType: 'building' },
    { id: 'due', label: 'Current Due', value: '87%', percent: 87, iconBg: '#80D7CE', barColor: '#01B19F', iconColor: '#0F766E', iconType: 'percent' },
  ],
  [
    { id: 'funnel', label: 'Leads/ Followups /Booked', value: '230 / 122 / 97', percent: 55, iconBg: '#FFBAFD', barColor: '#FF00D4', iconColor: '#A21CAF', iconType: 'eye' },
    { id: 'location', label: 'Leads Location Summary', value: '3', percent: 35, iconBg: '#FAF29C', barColor: '#B69200', iconColor: '#A16207', iconType: 'pin', hasViewMore: true },
  ],
];

export const TL_MONTHLY_UNITS_SOLD = [
  { month: 'Jan', units: 240 },
  { month: 'Feb', units: 310 },
  { month: 'Mar', units: 260 },
  { month: 'Apr', units: 330 },
  { month: 'May', units: 280 },
  { month: 'Jun', units: 340 },
  { month: 'Jul', units: 300 },
  { month: 'Aug', units: 320 },
  { month: 'Sep', units: 270 },
  { month: 'Oct', units: 290 },
  { month: 'Nov', units: 300 },
  { month: 'Dec', units: 325 },
];

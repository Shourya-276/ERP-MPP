export type MarketValueColumnId =
  | 'srNo'
  | 'monthYear'
  | 'date'
  | 'name'
  | 'wing'
  | 'unitNo'
  | 'carpet'
  | 'perSqFtRate'
  | 'rateFixed'
  | 'excessDiff'
  | 'agreementValueDev'
  | 'remark'
  | 'bookedInSoHo';

export type MarketValueFilterKey = 'status' | 'type' | 'wing' | 'location';
export type MarketValueFilterState = Record<MarketValueFilterKey, string[]>;

export interface TlMarketValueRecord {
  id: string;
  srNo: number;
  unit: string;
  status: 'Booked' | 'Hold';
  floor: number;
  areaFeet: number;
  areaMtr: string;
  type: '1 BHK' | '2 BHK' | '3 BHK';
  rrYear: string;
  rrRate: string;
  rrFactor: string;
  marketValue: string;
  carParkValue: string;
  total: string;
  monthYear: string;
  date: string;
  name: string;
  wing: 'Wing A' | 'Wing B' | 'Wing C';
  carpet: string;
  perSqFtRate: string;
  rateFixed: string;
  excessDiff: string;
  agreementValueDev: string;
  remark: string;
  bookedInSoHo: 'SO' | 'HO';
  location: 'Chembur' | 'Vikhroli' | 'Ghatkopar';
  contactNo: string;
}

export const MARKET_VALUE_COLUMN_OPTIONS: Array<{
  id: MarketValueColumnId;
  label: string;
}> = [
  { id: 'srNo', label: 'Sr no' },
  { id: 'monthYear', label: 'Month/Year' },
  { id: 'date', label: 'Date' },
  { id: 'name', label: 'Name' },
  { id: 'wing', label: 'Wing' },
  { id: 'unitNo', label: 'Unit No.' },
  { id: 'carpet', label: 'Carpet' },
  { id: 'perSqFtRate', label: 'Per sq.ft Rate' },
  { id: 'rateFixed', label: 'Rate Fixed' },
  { id: 'excessDiff', label: 'Excess/Difference' },
  { id: 'agreementValueDev', label: 'Agreement Value (Dev)' },
  { id: 'remark', label: 'Remark' },
  { id: 'bookedInSoHo', label: 'Booked in SO/HO' },
];

export const DEFAULT_MARKET_VALUE_COLUMNS: MarketValueColumnId[] = [
  'srNo',
  'unitNo',
];

export const MARKET_VALUE_FILTER_SECTIONS: Array<{
  key: MarketValueFilterKey;
  label: string;
  options: string[];
}> = [
  { key: 'status', label: 'Status', options: ['Booked', 'Hold'] },
  { key: 'type', label: 'Unit Type', options: ['1 BHK', '2 BHK', '3 BHK'] },
  { key: 'wing', label: 'Wing', options: ['Wing A', 'Wing B', 'Wing C'] },
  { key: 'location', label: 'Location', options: ['Chembur', 'Vikhroli', 'Ghatkopar'] },
];

export const EMPTY_MARKET_VALUE_FILTERS: MarketValueFilterState = {
  status: [],
  type: [],
  wing: [],
  location: [],
};

const ROW_PRESETS: Array<{
  status: 'Booked' | 'Hold';
  name: string;
  wing: 'Wing A' | 'Wing B' | 'Wing C';
  location: 'Chembur' | 'Vikhroli' | 'Ghatkopar';
  soHo: 'SO' | 'HO';
}> = [
  { status: 'Booked', name: 'Rahul Sharma', wing: 'Wing A', location: 'Chembur', soHo: 'SO' },
  { status: 'Hold', name: 'Anita Desai', wing: 'Wing A', location: 'Chembur', soHo: 'HO' },
  { status: 'Booked', name: 'Vikram Singh', wing: 'Wing A', location: 'Vikhroli', soHo: 'SO' },
  { status: 'Hold', name: 'Meera Patel', wing: 'Wing B', location: 'Chembur', soHo: 'HO' },
  { status: 'Booked', name: 'Karan Verma', wing: 'Wing A', location: 'Ghatkopar', soHo: 'SO' },
  { status: 'Hold', name: 'Arjun Malhotra', wing: 'Wing B', location: 'Vikhroli', soHo: 'HO' },
  { status: 'Booked', name: 'Sneha Kulkarni', wing: 'Wing A', location: 'Chembur', soHo: 'SO' },
  { status: 'Hold', name: 'Nikhil Dige', wing: 'Wing C', location: 'Chembur', soHo: 'HO' },
  { status: 'Booked', name: 'Priya Shah', wing: 'Wing A', location: 'Vikhroli', soHo: 'SO' },
  { status: 'Hold', name: 'Debansh Roy', wing: 'Wing B', location: 'Ghatkopar', soHo: 'HO' },
  { status: 'Booked', name: 'Rohan Tawde', wing: 'Wing A', location: 'Chembur', soHo: 'SO' },
];

export const INITIAL_TL_MARKET_VALUES: TlMarketValueRecord[] = ROW_PRESETS.map(
  (preset, index) => ({
    id: `MV-${index + 1}`,
    srNo: 1,
    unit: 'A-1106',
    status: preset.status,
    floor: 11,
    areaFeet: 811,
    areaMtr: '75.37',
    type: '3 BHK',
    rrYear: '2025-2026',
    rrRate: '1,49,560',
    rrFactor: '1.10',
    marketValue: '1,36,39,538',
    carParkValue: '5,21,217',
    total: '1,41,60,745',
    monthYear: 'Dec 2025',
    date: '15-12-2025',
    name: preset.name,
    wing: preset.wing,
    carpet: '811 sq.ft',
    perSqFtRate: '₹17,460',
    rateFixed: '₹17,200',
    excessDiff: '+₹2,10,860',
    agreementValueDev: '₹1,45,50,000',
    remark: 'Ready Reckoner aligned',
    bookedInSoHo: preset.soHo,
    location: preset.location,
    contactNo: '9820112413',
  })
);

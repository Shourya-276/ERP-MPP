import type { SiteVisitFilterState } from '@/features/presales/types/presalesSiteVisit.types';
import { UNIT_INVENTORY_BY_WING } from './tlInventoryGrid.constants';
import type { InventoryUnitCell } from '../types/tlInventory.types';

export type SalesReportViewMode = 'table' | 'unit';
export type SalesReportUnitStatus = 'Booked' | 'Hold' | 'Refuge Area';

export type SalesReportColumnId =
  | 'srNo' | 'projectName' | 'bookingDate' | 'monthYear' | 'firstApplicant'
  | 'secondApplicant' | 'contactNo' | 'flatNo' | 'wing' | 'configuration'
  | 'reraCarpet' | 'registration' | 'aadhar1' | 'aadhar2' | 'pan1' | 'pan2'
  | 'email' | 'residentAddress' | 'location' | 'bookingScheme' | 'sourceName'
  | 'executive' | 'salesManager' | 'closingManager' | 'brokerDetails' | 'floorNo'
  | 'perSqFtRate' | 'rateChart' | 'differencePsf' | 'agreementValue' | 'carParkValue'
  | 'avPlusCarPark' | 'finalAv' | 'gst5' | 'stampDuty6' | 'regCharges'
  | 'miscExpenses' | 'otherCharges' | 'totalAllInclusive' | 'carParkingPoss'
  | 'gstOnCp' | 'bookedIn' | 'bankName' | 'loanAmount' | 'bankerName'
  | 'bankerContact' | 'remark';

export const SALES_REPORT_COLUMN_OPTIONS: Array<{ id: SalesReportColumnId; label: string }> = [
  { id: 'srNo', label: 'Sr no' },
  { id: 'projectName', label: 'Project Name' },
  { id: 'bookingDate', label: 'Booking Date' },
  { id: 'monthYear', label: 'Month/Year' },
  { id: 'firstApplicant', label: '1st Applicant' },
  { id: 'secondApplicant', label: '2nd Applicant Name' },
  { id: 'contactNo', label: 'Contact No.' },
  { id: 'flatNo', label: 'Flat No' },
  { id: 'wing', label: 'Wing' },
  { id: 'configuration', label: 'Configuration' },
  { id: 'reraCarpet', label: 'Rera Carpet' },
  { id: 'registration', label: 'Registration' },
  { id: 'aadhar1', label: '1st Appl. Aadhar card' },
  { id: 'aadhar2', label: '2nd Appl. Aadhar card' },
  { id: 'pan1', label: '1st Appl. Pan No' },
  { id: 'pan2', label: '2nd Appl. Pan No' },
  { id: 'email', label: 'Email Address' },
  { id: 'residentAddress', label: 'Resident Address' },
  { id: 'location', label: 'Location' },
  { id: 'bookingScheme', label: 'Booking Scheme' },
  { id: 'sourceName', label: 'Source Name' },
  { id: 'executive', label: 'Telecallers/Executive' },
  { id: 'salesManager', label: 'Sales Manager' },
  { id: 'closingManager', label: 'Closing Manager' },
  { id: 'brokerDetails', label: 'Broker Contact Details' },
  { id: 'floorNo', label: 'Floor No' },
  { id: 'perSqFtRate', label: 'PerSq.Ft Rate' },
  { id: 'rateChart', label: 'Rate Chart' },
  { id: 'differencePsf', label: 'Difference (PSF)' },
  { id: 'agreementValue', label: 'Agreement Value' },
  { id: 'carParkValue', label: 'Car Park Value' },
  { id: 'avPlusCarPark', label: 'AV + Car Park Value' },
  { id: 'finalAv', label: 'Final AV Value' },
  { id: 'gst5', label: 'GST 5%' },
  { id: 'stampDuty6', label: 'Stamp Duty 6%' },
  { id: 'regCharges', label: 'Registration Charges' },
  { id: 'miscExpenses', label: 'Misc. Expenses' },
  { id: 'otherCharges', label: 'Other Charges' },
  { id: 'totalAllInclusive', label: 'Total All Inclusive' },
  { id: 'carParkingPoss', label: 'Car Parking (Poss)' },
  { id: 'gstOnCp', label: 'GST on CP (Poss)' },
  { id: 'bookedIn', label: 'Booked In' },
  { id: 'bankName', label: 'Bank Name (Loan)' },
  { id: 'loanAmount', label: 'Loan Amount' },
  { id: 'bankerName', label: 'Banker Name' },
  { id: 'bankerContact', label: 'Banker Contact' },
  { id: 'remark', label: 'Remark' },
];

export interface TlSalesReportRecord {
  id: string;
  srNo: number;
  unit: string;
  status: 'Booked' | 'Hold';
  source: string;
  floor: number;
  areaFeet: number;
  areaMtr: string;
  type: string;
  rrYear: string;
  rrRate: string;
  rrFactor: string;
  marketValue: string;
  carParkValue: string;
  total: string;
  location: string;
  ageGroup: string;
  budget: string;
  executive: string;
  firstApplicant: string;
  contactNo: string;
  bookingDate: string;
  monthYear: string;
  wing: string;
  projectName: string;
  bookedIn: string;
  remark: string;
}

const SEEDS: Array<{ status: 'Booked' | 'Hold'; source: string; location: string; ageGroup: string; budget: string; executive: string; name: string }> = [
  { status: 'Booked', source: 'Marketing', location: 'Vikhroli', ageGroup: '18 to 25', budget: '90 lacs - 1 Cr', executive: 'Priya Shah', name: 'Rahul Sharma' },
  { status: 'Hold', source: 'Marketing', location: 'Chembur', ageGroup: '26 to 35', budget: '71 lacs - 80 lacs', executive: 'Debansh Roy', name: 'Anita Desai' },
  { status: 'Booked', source: 'Referral', location: 'Chembur', ageGroup: '36 to 45', budget: '90 lacs - 1 Cr', executive: 'Rohan Tawde', name: 'Vikram Singh' },
  { status: 'Hold', source: 'Marketing', location: 'Ghatkopar', ageGroup: '46 to 55', budget: '81 lacs - 90 lacs', executive: 'Jaykant shirke', name: 'Meera Patel' },
  { status: 'Booked', source: 'Pre-Sales', location: 'Vikhroli', ageGroup: '36 to 45', budget: '1.20 Cr & Above', executive: 'Kavya patil', name: 'Karan Verma' },
  { status: 'Hold', source: 'Marketing', location: 'Thane', ageGroup: '18 to 25', budget: '1.01 Cr - 1.20 Cr', executive: 'Priya Shah', name: 'Arjun Malhotra' },
  { status: 'Booked', source: 'Channel Partner (CP)', location: 'Chembur', ageGroup: '26 to 35', budget: '90 lacs - 1 Cr', executive: 'Debansh Roy', name: 'Sneha Kulkarni' },
  { status: 'Hold', source: 'Marketing', location: 'Mulund', ageGroup: '56 +', budget: '71 lacs - 80 lacs', executive: 'Rohan Tawde', name: 'Nikhil Dige' },
  { status: 'Booked', source: 'Developer Reference', location: 'Vikhroli', ageGroup: '18 to 25', budget: '90 lacs - 1 Cr', executive: 'Priya Shah', name: 'Sanjana Maurya' },
  { status: 'Hold', source: 'Marketing', location: 'Chembur', ageGroup: '36 to 45', budget: '1.01 Cr - 1.20 Cr', executive: 'Kavya patil', name: 'Dattatray Raut' },
];

export const INITIAL_TL_SALES_REPORT_ROWS: TlSalesReportRecord[] = SEEDS.map((s, idx) => ({
  id: `SR-${idx + 1}`,
  srNo: 1,
  unit: 'A-1106',
  status: s.status,
  source: s.source,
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
  location: s.location,
  ageGroup: s.ageGroup,
  budget: s.budget,
  executive: s.executive,
  firstApplicant: s.name,
  contactNo: '9820112413',
  bookingDate: '12-12-2025',
  monthYear: 'Dec 2025',
  wing: 'Wing A',
  projectName: 'Swastik Platinum',
  bookedIn: 'SO',
  remark: 'Token & KYC verified',
}));

export interface SalesReportUnitCell {
  id: string;
  floor: number;
  unitNo: string;
  status: SalesReportUnitStatus;
  ownerName?: string;
  isXl?: boolean;
  hasCar?: boolean;
  source: string;
  location: string;
}

export const INITIAL_SALES_REPORT_UNITS: SalesReportUnitCell[] =
  UNIT_INVENTORY_BY_WING['Wing A'].map((cell: InventoryUnitCell, i) => ({
    id: cell.id,
    floor: cell.floor,
    unitNo: cell.unitNo,
    status:
      cell.status === 'Refuge Area'
        ? 'Refuge Area'
        : cell.status === 'Hold'
          ? 'Hold'
          : 'Booked',
    ownerName: cell.status === 'Refuge Area' ? undefined : cell.ownerName ?? "Mr. Sunil D'Souza",
    isXl: cell.isXl,
    hasCar: cell.hasCar,
    source: SEEDS[i % SEEDS.length].source,
    location: SEEDS[i % SEEDS.length].location,
  }));

export function filterSalesReportRows(
  rows: TlSalesReportRecord[],
  search: string,
  filters: SiteVisitFilterState
): TlSalesReportRecord[] {
  const q = search.trim().toLowerCase();
  return rows.filter((r) => {
    if (filters.location.length > 0 && !filters.location.includes(r.location)) return false;
    if (filters.age.length > 0 && !filters.age.includes(r.ageGroup)) return false;
    if (filters.source.length > 0 && !filters.source.includes(r.source)) return false;
    if (filters.budget.length > 0 && !filters.budget.includes(r.budget)) return false;
    if (filters.executive.length > 0 && !filters.executive.includes(r.executive)) return false;
    if (!q) return true;
    return (
      r.unit.toLowerCase().includes(q) ||
      r.firstApplicant.toLowerCase().includes(q) ||
      r.source.toLowerCase().includes(q) ||
      r.status.toLowerCase().includes(q)
    );
  });
}

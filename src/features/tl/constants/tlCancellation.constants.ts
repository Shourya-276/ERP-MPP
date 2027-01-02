import { AlarmClock, BookmarkCheck, CheckCircle2, XCircle } from 'lucide-react';
import type {
  SiteVisitFilterKey,
  SiteVisitFilterState,
} from '@/features/presales/types/presalesSiteVisit.types';
import type { TlStatCardItem } from '../components/common/TlStatCardsGrid';

export type CancellationColumnId =
  | 'srNo' | 'bookingDate' | 'monthYear' | 'firstApplicant' | 'secondApplicant'
  | 'contactNo' | 'flatNo' | 'wing' | 'configuration' | 'reraCarpet'
  | 'registration' | 'aadhar1' | 'aadhar2' | 'pan1' | 'pan2' | 'email'
  | 'residentAdd' | 'location' | 'bookingScheme' | 'source' | 'sourceName'
  | 'executive' | 'salesManager' | 'closingManager' | 'brokerDetails'
  | 'floorNo' | 'perSqFtRate' | 'rateChartPsf' | 'differencePsf'
  | 'agreementValue' | 'carParkValue' | 'avPlusCarPark' | 'finalAv'
  | 'gst5' | 'stampDuty6' | 'regChgs' | 'miscExpenses' | 'otherCharges'
  | 'totalAllInclusive' | 'carParkingPos' | 'gstOnCpPos' | 'bookedIn'
  | 'bankName' | 'loanAmount' | 'bankerName' | 'bankerContact'
  | 'cancellationDate' | 'cancellationRemark';

export const CANCELLATION_COLUMN_OPTIONS: Array<{
  id: CancellationColumnId;
  label: string;
}> = [
  { id: 'srNo', label: 'Sr no' },
  { id: 'bookingDate', label: 'Booking Date' },
  { id: 'monthYear', label: 'Month/Year' },
  { id: 'firstApplicant', label: '1st Applicant' },
  { id: 'secondApplicant', label: '2nd Applicant Name' },
  { id: 'contactNo', label: 'Contact No.' },
  { id: 'flatNo', label: 'Flat No.' },
  { id: 'wing', label: 'Wing' },
  { id: 'configuration', label: 'Configuration' },
  { id: 'reraCarpet', label: 'RERA Carpet' },
  { id: 'registration', label: 'Registration' },
  { id: 'aadhar1', label: '1st App. Aadhar Card' },
  { id: 'aadhar2', label: '2nd App. Aadhar Card' },
  { id: 'pan1', label: '1st App. PAN No.' },
  { id: 'pan2', label: '2nd App. PAN No.' },
  { id: 'email', label: 'Email Address' },
  { id: 'residentAdd', label: 'Resident Add.' },
  { id: 'location', label: 'Location' },
  { id: 'bookingScheme', label: 'Booking Scheme' },
  { id: 'source', label: 'Source' },
  { id: 'sourceName', label: 'Source Name' },
  { id: 'executive', label: 'Telecallers/Exe' },
  { id: 'salesManager', label: 'Sales Manager' },
  { id: 'closingManager', label: 'Closing Manager' },
  { id: 'brokerDetails', label: "Broker's Details" },
  { id: 'floorNo', label: 'Floor No.' },
  { id: 'perSqFtRate', label: 'Per sq.ft rate' },
  { id: 'rateChartPsf', label: 'Rate Chart PSF' },
  { id: 'differencePsf', label: 'Difference (PSF)' },
  { id: 'agreementValue', label: 'Agreement Value' },
  { id: 'carParkValue', label: 'Car Park Value' },
  { id: 'avPlusCarPark', label: 'AV + Car Park Value' },
  { id: 'finalAv', label: 'Final AV Value' },
  { id: 'gst5', label: 'GST (5%)' },
  { id: 'stampDuty6', label: 'Stamp Duty (6%)' },
  { id: 'regChgs', label: 'Registration Chgs' },
  { id: 'miscExpenses', label: 'Misc. Expenses' },
  { id: 'otherCharges', label: 'Other Charges' },
  { id: 'totalAllInclusive', label: 'Total All-Inclusive' },
  { id: 'carParkingPos', label: 'Car Parking (POS)' },
  { id: 'gstOnCpPos', label: 'GST on CP (POS)' },
  { id: 'bookedIn', label: 'Booked in' },
  { id: 'bankName', label: 'Bank Name (Loan)' },
  { id: 'loanAmount', label: 'Loan Amount' },
  { id: 'bankerName', label: 'Banker Name' },
  { id: 'bankerContact', label: 'Banker Contact' },
  { id: 'cancellationDate', label: 'Cancellation Date' },
  { id: 'cancellationRemark', label: 'Cancellation Remark' },
];

export const TL_CANCELLATION_STATS: TlStatCardItem[] = [
  { id: 'requests', label: 'Requests', value: 4, trendText: '+5.2%', isPositive: true, tone: 'blue', icon: AlarmClock },
  { id: 'approved', label: 'Approved', value: 3, trendText: '+5.2%', isPositive: true, tone: 'purple', icon: CheckCircle2 },
  { id: 'refunds', label: 'Refunds', value: 7, trendText: '-5.2%', isPositive: false, tone: 'pink', icon: BookmarkCheck },
  { id: 'cancellation-pct', label: 'Cancellation %', value: '4%', trendText: '-5.2%', isPositive: false, tone: 'orange', icon: XCircle },
];

export interface TlCancellationRecord {
  id: string;
  srNo: number;
  customerName: string;
  contactNo: string;
  maskedContact: string;
  wing: string;
  floor: number;
  unitNo: string;
  agreementValue: string;
  allInclusive: string;
  reason: string;
  cancellationSource: string;
  filterSource: string;
  location: string;
  ageGroup: string;
  budget: string;
  executive: string;
  bookingDate: string;
  monthYear: string;
  configuration: string;
  cancellationDate: string;
  cancellationRemark: string;
}

const SEEDS: Array<{
  cSource: string;
  fSource: string;
  loc: string;
  age: string;
  bgt: string;
  exec: string;
}> = [
  { cSource: 'Marketing', fSource: 'Marketing', loc: 'Vikhroli', age: '18 to 25', bgt: '71 lacs - 80 lacs', exec: 'Priya Shah' },
  { cSource: 'Pre-sales', fSource: 'Pre-Sales', loc: 'Chembur', age: '26 to 35', bgt: '90 lacs - 1 Cr', exec: 'Debansh Roy' },
  { cSource: 'Referral', fSource: 'Referral', loc: 'Ghatkopar', age: '36 to 45', bgt: '81 lacs - 90 lacs', exec: 'Rohan Tawde' },
  { cSource: 'Channel Partner', fSource: 'Channel Partner (CP)', loc: 'Thane', age: '46 to 55', bgt: '1.01 Cr - 1.20 Cr', exec: 'Jaykant shirke' },
  { cSource: 'Developer Referrence', fSource: 'Developer Reference', loc: 'Mulund', age: '56 +', bgt: '1.20 Cr & Above', exec: 'Kavya patil' },
  { cSource: 'Channel Partner', fSource: 'Channel Partner (CP)', loc: 'Vikhroli', age: '18 to 25', bgt: '71 lacs - 80 lacs', exec: 'Priya Shah' },
  { cSource: 'Marketing', fSource: 'Marketing', loc: 'Chembur', age: '36 to 45', bgt: '90 lacs - 1 Cr', exec: 'Debansh Roy' },
  { cSource: 'Pre-sales', fSource: 'Pre-Sales', loc: 'Vikhroli', age: '26 to 35', bgt: '81 lacs - 90 lacs', exec: 'Rohan Tawde' },
  { cSource: 'Referral', fSource: 'Referral', loc: 'Ghatkopar', age: '18 to 25', bgt: '90 lacs - 1 Cr', exec: 'Priya Shah' },
  { cSource: 'Channel Partner', fSource: 'Channel Partner (CP)', loc: 'Chembur', age: '36 to 45', bgt: '1.01 Cr - 1.20 Cr', exec: 'Kavya patil' },
  { cSource: 'Referral', fSource: 'Referral', loc: 'Thane', age: '46 to 55', bgt: '71 lacs - 80 lacs', exec: 'Jaykant shirke' },
  { cSource: 'Channel Partner', fSource: 'Channel Partner (CP)', loc: 'Vikhroli', age: '26 to 35', bgt: '90 lacs - 1 Cr', exec: 'Priya Shah' },
];

export const INITIAL_TL_CANCELLATIONS: TlCancellationRecord[] = SEEDS.map((s, idx) => ({
  id: `CAN-${13123 + idx}`,
  srNo: 1,
  customerName: 'Dattatray Raut',
  contactNo: '9820119123',
  maskedContact: '******9123',
  wing: 'A',
  floor: 14,
  unitNo: 'A-2102',
  agreementValue: '79,35,900',
  allInclusive: '90,21,2131',
  reason: 'Not Interested',
  cancellationSource: s.cSource,
  filterSource: s.fSource,
  location: s.loc,
  ageGroup: s.age,
  budget: s.bgt,
  executive: s.exec,
  bookingDate: '12-09-2025',
  monthYear: 'Sep 2025',
  configuration: '2 BHK',
  cancellationDate: '20-12-2025',
  cancellationRemark: 'Client requested refund after unit cancellation',
}));

export function filterTlCancellations(
  rows: TlCancellationRecord[],
  search: string,
  filters: SiteVisitFilterState
): TlCancellationRecord[] {
  const q = search.trim().toLowerCase();
  return rows.filter((r) => {
    const checks: Array<[SiteVisitFilterKey, string]> = [
      ['location', r.location],
      ['age', r.ageGroup],
      ['source', r.filterSource],
      ['budget', r.budget],
      ['executive', r.executive],
    ];
    for (const [key, val] of checks) {
      if (filters[key].length > 0 && !filters[key].includes(val)) return false;
    }
    if (!q) return true;
    return (
      r.customerName.toLowerCase().includes(q) ||
      r.unitNo.toLowerCase().includes(q) ||
      r.id.toLowerCase().includes(q) ||
      r.reason.toLowerCase().includes(q) ||
      r.cancellationSource.toLowerCase().includes(q)
    );
  });
}

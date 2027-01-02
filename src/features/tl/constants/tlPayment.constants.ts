import type {
  SiteVisitFilterKey,
  SiteVisitFilterState,
} from '@/features/presales/types/presalesSiteVisit.types';

export type PaymentColumnId =
  | 'srNo' | 'bookingDate' | 'customerName' | 'flatNo' | 'wing'
  | 'expDate' | 'decidedAmount' | 'noOfPayment' | 'particulars'
  | 'amountReceived' | 'taxesAmount' | 'receivingDate' | 'month'
  | 'paymentMethod' | 'paymentDate' | 'bank' | 'accountNumber'
  | 'ifsc' | 'checkTransNo' | 'receiptNo' | 'paymentReceived'
  | 'remark' | 'smName';

export const PAYMENT_COLUMN_OPTIONS: Array<{ id: PaymentColumnId; label: string }> = [
  { id: 'srNo', label: 'Sr no' },
  { id: 'bookingDate', label: 'Booking Date' },
  { id: 'customerName', label: 'Customer Name' },
  { id: 'flatNo', label: 'Flat No' },
  { id: 'wing', label: 'Wing' },
  { id: 'expDate', label: 'Exp. Date of Payment' },
  { id: 'decidedAmount', label: 'Decided Amount' },
  { id: 'noOfPayment', label: 'No. of Payment' },
  { id: 'particulars', label: 'Particulars' },
  { id: 'amountReceived', label: 'Amount Received' },
  { id: 'taxesAmount', label: 'Taxes Amount' },
  { id: 'receivingDate', label: 'Amount Receiving Date' },
  { id: 'month', label: 'Month' },
  { id: 'paymentMethod', label: 'Payment Method' },
  { id: 'paymentDate', label: 'Payment Date' },
  { id: 'bank', label: 'Bank' },
  { id: 'accountNumber', label: 'Account Number' },
  { id: 'ifsc', label: 'IFSC' },
  { id: 'checkTransNo', label: 'Check No. & Trans No.' },
  { id: 'receiptNo', label: 'Receipt No.' },
  { id: 'paymentReceived', label: 'Payment Received' },
  { id: 'remark', label: 'Remark' },
  { id: 'smName', label: 'SM Name' },
];

export interface TlPaymentRecord {
  id: string;
  srNo: number;
  customerName: string;
  unitNo: string;
  remarks: string;
  loanFlag: number;
  mobileNo: string;
  maskedMobile: string;
  psf: string;
  avgValue: string;
  totalReceipts: string;
  rcvdPct: string;
  rcvdAmount: string;
  rcvblPct: string;
  rcvblAmount: string;
  carParking: string;
  bookingDate: string;
  bank: string;
  status: 'Confirmed' | 'Pending';
  ledger: string;
  isPendingHold: boolean;
  wing: string;
  paymentMethod: string;
  receiptNo: string;
  smName: string;
  location: string;
  ageGroup: string;
  source: string;
  budget: string;
  executive: string;
}

const SEEDS: Array<{
  loc: string;
  age: string;
  src: string;
  bgt: string;
  exec: string;
  rcvblAmt: string;
}> = [
  { loc: 'Vikhroli', age: '18 to 25', src: 'Marketing', bgt: '71 lacs - 80 lacs', exec: 'Priya Shah', rcvblAmt: '34,67,532' },
  { loc: 'Chembur', age: '26 to 35', src: 'Pre-Sales', bgt: '90 lacs - 1 Cr', exec: 'Debansh Roy', rcvblAmt: '34,67,532' },
  { loc: 'Ghatkopar', age: '36 to 45', src: 'Referral', bgt: '81 lacs - 90 lacs', exec: 'Rohan Tawde', rcvblAmt: '34,67,532' },
  { loc: 'Vikhroli', age: '36 to 45', src: 'Marketing', bgt: '1.01 Cr - 1.20 Cr', exec: 'Jaykant shirke', rcvblAmt: '34,67,532' },
  { loc: 'Thane', age: '18 to 25', src: 'Channel Partner (CP)', bgt: '71 lacs - 80 lacs', exec: 'Kavya patil', rcvblAmt: '34,67,532' },
  { loc: 'Mulund', age: '56 +', src: 'Developer Reference', bgt: '1.20 Cr & Above', exec: 'Priya Shah', rcvblAmt: '34,67,532' },
  { loc: 'Chembur', age: '26 to 35', src: 'Marketing', bgt: '90 lacs - 1 Cr', exec: 'Debansh Roy', rcvblAmt: '34,67,532' },
  { loc: 'Vikhroli', age: '46 to 55', src: 'Pre-Sales', bgt: '71 lacs - 80 lacs', exec: 'Rohan Tawde', rcvblAmt: '34,67,532' },
  { loc: 'Ghatkopar', age: '18 to 25', src: 'Referral', bgt: '81 lacs - 90 lacs', exec: 'Priya Shah', rcvblAmt: '34,67,532' },
  { loc: 'Chembur', age: '36 to 45', src: 'Marketing', bgt: '1.01 Cr - 1.20 Cr', exec: 'Kavya patil', rcvblAmt: '34,67,532' },
  { loc: 'Vikhroli', age: '18 to 25', src: 'Marketing', bgt: '90 lacs - 1 Cr', exec: 'Priya Shah', rcvblAmt: '24,67,532' },
  { loc: 'Thane', age: '46 to 55', src: 'Channel Partner (CP)', bgt: '71 lacs - 80 lacs', exec: 'Debansh Roy', rcvblAmt: '34,67,532' },
];

export const INITIAL_TL_PAYMENTS: TlPaymentRecord[] = SEEDS.map((s, idx) => ({
  id: `PAY-${13123 + idx}`,
  srNo: 1,
  customerName: 'Dattatray Raut',
  unitNo: 'A-2102',
  remarks: 'Bank loan not approved yet',
  loanFlag: 0,
  mobileNo: '9820114325',
  maskedMobile: '******4325',
  psf: '21,324',
  avgValue: '1,34,67,532',
  totalReceipts: '1,34,67,532',
  rcvdPct: '86%',
  rcvdAmount: '1,34,67,532',
  rcvblPct: '14%',
  rcvblAmount: s.rcvblAmt,
  carParking: 'N/A',
  bookingDate: '2022-07-12',
  bank: 'N/A',
  status: 'Confirmed',
  ledger: 'N/A',
  isPendingHold: true,
  wing: 'Wing A',
  paymentMethod: 'RTGS',
  receiptNo: `RCP-${401 + idx}`,
  smName: s.exec,
  location: s.loc,
  ageGroup: s.age,
  source: s.src,
  budget: s.bgt,
  executive: s.exec,
}));

export function filterTlPayments(
  rows: TlPaymentRecord[],
  reviewMode: boolean,
  search: string,
  filters: SiteVisitFilterState
): TlPaymentRecord[] {
  const q = search.trim().toLowerCase();
  return rows.filter((r) => {
    if (reviewMode && !r.isPendingHold) return false;
    const checks: Array<[SiteVisitFilterKey, string]> = [
      ['location', r.location],
      ['age', r.ageGroup],
      ['source', r.source],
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
      r.remarks.toLowerCase().includes(q) ||
      r.status.toLowerCase().includes(q)
    );
  });
}

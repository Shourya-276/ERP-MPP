export type PaymentColumnId =
  | 'srNo' | 'bookingDate' | 'customerName' | 'flatNo' | 'wing'
  | 'expDate' | 'decidedAmount' | 'noOfPayment' | 'particulars'
  | 'amountReceived' | 'taxesAmount' | 'receivingDate' | 'month'
  | 'paymentMethod' | 'paymentDate' | 'bank' | 'accountNumber'
  | 'ifsc' | 'checkTransNo' | 'receiptNo' | 'paymentReceived'
  | 'remark' | 'smName';

export interface PaymentFilterState {
  location: string;
  age: string;
  source: string;
  budget: string;
  dateRange: string;
  projectName: string;
  customFrom: number;
  customTo: number;
}

export const EMPTY_PAYMENT_FILTERS: PaymentFilterState = {
  location: '',
  age: '',
  source: '',
  budget: '',
  dateRange: '',
  projectName: 'All Projects',
  customFrom: 9,
  customTo: 13,
};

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

export const PAYMENT_FILTER_SECTIONS: Array<{
  key: Exclude<keyof PaymentFilterState, 'customFrom' | 'customTo'>;
  label: string;
  options: string[];
}> = [
  { key: 'location', label: 'Location', options: ['Vikhroli', 'Ghatkopar', 'Chembur', 'Thane', 'Mulund'] },
  { key: 'age', label: 'Age', options: ['18 to 25', '26 to 35', '36 to 45', '46 to 55', '56 +'] },
  { key: 'source', label: 'Source', options: ['Marketing', 'Pre-Sales', 'Referral', 'Channel Partner (CP)', 'Developer Reference'] },
  { key: 'budget', label: 'Budget', options: ['71 lacs - 80 lacs', '81 lacs - 90 lacs', '90 lacs - 1 Cr', '1.01 Cr - 1.20 Cr', '1.20 Cr & Above'] },
  { key: 'dateRange', label: 'Date Range', options: ['Last 7 Days', 'Last 30 Days', 'Last 90 Days', 'This Month', 'Last Month', 'This Year', 'Lifetime', 'Custom Range'] },
  { key: 'projectName', label: 'Project Name', options: ['All Projects', 'Swastik Galaxy', 'Swastik Legacy'] },
];

export interface TlPaymentRecord {
  id: string;
  srNo: number;
  customerName: string;
  unitNo: string;
  remarks: string;
  loanProvider: string;
  ownContribution: string;
  bankLoan: string;
  receivablePct: string;
  receivedPct: string;
  isPendingHold: boolean;
  bookingDate: string;
  wing: string;
  decidedAmount: string;
  amountReceived: string;
  paymentMethod: string;
  bank: string;
  receiptNo: string;
  smName: string;
  location: string;
  ageGroup: string;
  source: string;
  budget: string;
  projectName: string;
  contactNo: string;
}

const SEEDS: Array<{
  recPct: string;
  rcvdPct: string;
  remark: string;
  pending: boolean;
  loc: string;
  age: string;
  src: string;
  bgt: string;
  proj: string;
}> = [
  { recPct: '86%', rcvdPct: '14%', remark: 'Payment Delay', pending: true, loc: 'Vikhroli', age: '18 to 25', src: 'Marketing', bgt: '71 lacs - 80 lacs', proj: 'Swastik Galaxy' },
  { recPct: '0%', rcvdPct: '100%', remark: 'Payment Delay', pending: true, loc: 'Chembur', age: '26 to 35', src: 'Pre-Sales', bgt: '90 lacs - 1 Cr', proj: 'Swastik Legacy' },
  { recPct: '86%', rcvdPct: '14%', remark: 'Instalment #3', pending: true, loc: 'Ghatkopar', age: '36 to 45', src: 'Referral', bgt: '81 lacs - 90 lacs', proj: 'Swastik Galaxy' },
  { recPct: '86%', rcvdPct: '14%', remark: 'Instalment #3', pending: true, loc: 'Vikhroli', age: '46 to 55', src: 'Marketing', bgt: '1.01 Cr - 1.20 Cr', proj: 'Swastik Legacy' },
  { recPct: '86%', rcvdPct: '14%', remark: 'Payment Delay', pending: true, loc: 'Thane', age: '18 to 25', src: 'Channel Partner (CP)', bgt: '71 lacs - 80 lacs', proj: 'Swastik Galaxy' },
  { recPct: '86%', rcvdPct: '14%', remark: 'Payment Delay', pending: true, loc: 'Mulund', age: '56 +', src: 'Developer Reference', bgt: '1.20 Cr & Above', proj: 'Swastik Legacy' },
  { recPct: '86%', rcvdPct: '14%', remark: 'Payment Delay', pending: true, loc: 'Chembur', age: '26 to 35', src: 'Marketing', bgt: '90 lacs - 1 Cr', proj: 'Swastik Galaxy' },
  { recPct: '86%', rcvdPct: '14%', remark: 'Payment Delay', pending: true, loc: 'Vikhroli', age: '36 to 45', src: 'Pre-Sales', bgt: '71 lacs - 80 lacs', proj: 'Swastik Legacy' },
  { recPct: '86%', rcvdPct: '14%', remark: 'Payment Delay', pending: true, loc: 'Ghatkopar', age: '18 to 25', src: 'Referral', bgt: '81 lacs - 90 lacs', proj: 'Swastik Galaxy' },
  { recPct: '86%', rcvdPct: '14%', remark: 'Payment Delay', pending: true, loc: 'Chembur', age: '26 to 35', src: 'Marketing', bgt: '1.01 Cr - 1.20 Cr', proj: 'Swastik Legacy' },
  { recPct: '86%', rcvdPct: '14%', remark: 'Payment Delay', pending: true, loc: 'Vikhroli', age: '18 to 25', src: 'Marketing', bgt: '90 lacs - 1 Cr', proj: 'Swastik Galaxy' },
  { recPct: '86%', rcvdPct: '14%', remark: 'Payment Delay', pending: true, loc: 'Thane', age: '46 to 55', src: 'Channel Partner (CP)', bgt: '71 lacs - 80 lacs', proj: 'Swastik Legacy' },
];

export const INITIAL_TL_PAYMENTS: TlPaymentRecord[] = SEEDS.map((s, idx) => ({
  id: `PAY-${13123 + idx}`,
  srNo: 1,
  customerName: 'Dattatray Raut',
  unitNo: 'A-2102',
  remarks: s.remark,
  loanProvider: 'HDFC',
  ownContribution: '73,40,330',
  bankLoan: '30,10,000',
  receivablePct: s.recPct,
  receivedPct: s.rcvdPct,
  isPendingHold: s.pending,
  bookingDate: '12-09-2025',
  wing: 'Wing A',
  decidedAmount: '1,03,50,330',
  amountReceived: '14,49,046',
  paymentMethod: 'RTGS',
  bank: 'HDFC Escrow',
  receiptNo: `RCP-${401 + idx}`,
  smName: 'Priya Shah',
  location: s.loc,
  ageGroup: s.age,
  source: s.src,
  budget: s.bgt,
  projectName: s.proj,
  contactNo: '9820112413',
}));

export function filterTlPayments(
  rows: TlPaymentRecord[],
  reviewMode: boolean,
  search: string,
  filters: PaymentFilterState
): TlPaymentRecord[] {
  const q = search.trim().toLowerCase();
  return rows.filter((r) => {
    if (reviewMode && !r.isPendingHold) return false;
    if (filters.location && r.location !== filters.location) return false;
    if (filters.age && r.ageGroup !== filters.age) return false;
    if (filters.source && r.source !== filters.source) return false;
    if (filters.budget && r.budget !== filters.budget) return false;
    if (filters.projectName && filters.projectName !== 'All Projects' && r.projectName !== filters.projectName) {
      return false;
    }
    if (!q) return true;
    return (
      r.customerName.toLowerCase().includes(q) ||
      r.unitNo.toLowerCase().includes(q) ||
      r.id.toLowerCase().includes(q) ||
      r.loanProvider.toLowerCase().includes(q) ||
      r.remarks.toLowerCase().includes(q)
    );
  });
}

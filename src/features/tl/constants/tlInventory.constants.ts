import type {
  LedgerColumnId,
  PaymentReceiptRow,
  SearchInventoryRow,
  SearchResultColumnId,
  UnitSummaryGroup,
  CustomerCommentRow,
  LedgerTransactionRow,
} from '../types/tlInventory.types';

export const INVENTORY_PROJECT_CONTEXTS = [
  { location: 'Chembur', project: 'Swastik', projectName: 'Swastik Platinum' },
  { location: 'Vikhroli', project: 'Swastik', projectName: 'Swastik Legacy' },
  { location: 'Ghatkopar', project: 'Swastik', projectName: 'Swastik Divine' },
];

export const DYNAMIC_WING_OPTIONS = ['Wing A', 'Wing B', 'Wing C'];
export const DYNAMIC_FLAT_OPTIONS = ['Flat no.1', 'Flat no.2', 'Flat no.3'];
export const DYNAMIC_AREA_OPTIONS = [
  'Floor 1 to 5 - [469]',
  'Floor 6 to 6 - [Refuge Area]',
  'Floor 7 to 11 - [469]',
  'Floor 12 to 12 - [Tenant]',
  'Floor 13 to 13 - [Refuge Area]',
  'Floor 14 to 20 - [469]',
];

export const SEARCH_RESULT_COLUMN_OPTIONS: Array<{
  id: SearchResultColumnId;
  label: string;
}> = [
  { id: 'srNo', label: 'Sr. no' },
  { id: 'buildingWing', label: 'Building /Wing' },
  { id: 'unitNo', label: 'Unit No.' },
  { id: 'minRate', label: 'Min Rate' },
  { id: 'unitType', label: 'Unit Type' },
  { id: 'unitHolding', label: 'Unit Holding' },
  { id: 'unitCategory', label: 'Unit Category' },
  { id: 'unitArea', label: 'Unit Area' },
  { id: 'bookingStatus', label: 'Booking Status' },
];

export const SEARCH_INVENTORY_ROWS: SearchInventoryRow[] = [
  { id: 'SR-1', srNo: '#1', buildingWing: 'Main', floor: 22, unitNo: 'A-2206', minRate: 0, unitType: '3 bhk', bhkKey: '3 BHK', unitHolding: 'SALE', unitCategory: 'Residential', unitArea: 786, bookingStatus: 'UNSOLD' },
  { id: 'SR-2', srNo: '#2', buildingWing: 'Main', floor: 22, unitNo: 'A-2201', minRate: 18500, unitType: '2 bhk', bhkKey: '2 BHK', unitHolding: 'SALE', unitCategory: 'Residential', unitArea: 619, bookingStatus: 'UNSOLD' },
  { id: 'SR-3', srNo: '#3', buildingWing: 'Wing A', floor: 21, unitNo: 'A-2102', minRate: 18200, unitType: '2 bhk', bhkKey: '2 BHK', unitHolding: 'SALE', unitCategory: 'Residential', unitArea: 619, bookingStatus: 'UNSOLD' },
  { id: 'SR-4', srNo: '#4', buildingWing: 'Wing A', floor: 20, unitNo: 'A-2003', minRate: 17900, unitType: '1 bhk', bhkKey: '1 BHK', unitHolding: 'SALE', unitCategory: 'Residential', unitArea: 469, bookingStatus: 'BLOCKED' },
  { id: 'SR-5', srNo: '#5', buildingWing: 'Wing B', floor: 18, unitNo: 'B-1804', minRate: 19100, unitType: '3 bhk', bhkKey: '3 BHK', unitHolding: 'SALE', unitCategory: 'Residential', unitArea: 786, bookingStatus: 'UNSOLD' },
  { id: 'SR-6', srNo: '#6', buildingWing: 'Wing C', floor: 17, unitNo: 'C-1701', minRate: 17400, unitType: '1 bhk', bhkKey: '1 BHK', unitHolding: 'TENANT', unitCategory: 'Residential', unitArea: 469, bookingStatus: 'BLOCKED' },
];

export const UNIT_SUMMARY_GROUPS: UnitSummaryGroup[] = [
  { id: '1bhk', label: '1 BHK', pillClass: 'bg-emerald-100 text-emerald-700', barColor: '#14B8A6', totalCount: 99, areaCode: '41892', blocked: 0, socBlocked: 0, zeroPmt: 1, underProcess: 10, unregisteredSold: 11, registeredSold: 116, unsold: 0 },
  { id: '2bhk', label: '2 BHK', pillClass: 'bg-emerald-100 text-emerald-700', barColor: '#F97316', totalCount: 135, areaCode: '52341', blocked: 0, socBlocked: 0, zeroPmt: 0, underProcess: 3, unregisteredSold: 2, registeredSold: 95, unsold: 0 },
  { id: '3bhk', label: '3 BHK', pillClass: 'bg-emerald-100 text-emerald-700', barColor: '#22C55E', totalCount: 35, areaCode: '61234', blocked: 0, socBlocked: 0, zeroPmt: 0, underProcess: 2, unregisteredSold: 2, registeredSold: 31, unsold: 0 },
  { id: 'refuge', label: 'REFUGE', pillClass: 'bg-rose-100 text-rose-600', barColor: '#BE123C', totalCount: 4, areaCode: '71892', blocked: 0, socBlocked: 0, zeroPmt: 0, underProcess: 0, unregisteredSold: 0, registeredSold: 0, unsold: 0 },
];

export const INITIAL_PAYMENT_RECEIPTS: PaymentReceiptRow[] = Array.from(
  { length: 8 },
  (_, index) => ({
    id: `REC-${index + 1}`,
    srNo: index + 1,
    voucherDate: '13-07-2022',
    credit: '10,00,000',
    receipt: 'Installment',
  })
);

export const INITIAL_CUSTOMER_COMMENTS: CustomerCommentRow[] = [
  { id: 'CM-1', comment: 'Recd Payment', status: 'Client', addedBy: 'Anita K', addedDate: '28-02-2024 11:24', reminder: 'No' },
  { id: 'CM-2', comment: 'Sent Him DI and Receipt Via WhatsApp He will initiate the same from bank', status: 'Client', addedBy: 'Diksha P', addedDate: '28-02-2024 11:24', reminder: 'No' },
  { id: 'CM-3', comment: 'Updated Mortgage Details - Diksha', status: 'Client', addedBy: 'Anita K', addedDate: '28-02-2024 11:24', reminder: 'No' },
  { id: 'CM-4', comment: 'Personal Reason', status: 'Client', addedBy: 'Anita K', addedDate: '28-02-2024 11:24', reminder: 'No' },
  { id: 'CM-5', comment: 'Int in 619 sq carpet area', status: 'Client', addedBy: 'Anita K', addedDate: '28-02-2024 11:24', reminder: 'No', editable: true },
];

export const LEDGER_COLUMN_OPTIONS: Array<{ id: LedgerColumnId; label: string }> = [
  { id: 'sr', label: 'Sr no' },
  { id: 'date', label: 'Date' },
  { id: 'particulars', label: 'Particulars' },
  { id: 'vchType', label: 'Vch Type' },
  { id: 'debit', label: 'Debit' },
  { id: 'credit', label: 'Credit' },
  { id: 'receiptType', label: 'Receipt Type' },
  { id: 'vchNo', label: 'Vch No' },
  { id: 'project', label: 'Project' },
  { id: 'action', label: 'Action' },
];

export const INITIAL_LEDGER_TRANSACTIONS: LedgerTransactionRow[] = [
  { id: 'LG-1', sr: 1, date: '03-12-2024', particulars: 'A-2001 : Swastik Divine : Main : Mr. Nishant Mirchandani', vchType: 'Journal', debit: '10,38,450', credit: '0', receiptType: 'Transfer', vchNo: '—', project: 'Swastik Divine', company: 'Swastik Realtors', instrumentType: 'Other', instrumentNo: '0', instrumentDate: '01-11-2025', notes: 'BEING SALES BOOKED ON AGREEMENT VALUE Rs.11295163 - 100% = LESS PREV SALE 91% NOW 9% SALE BOOKED. ##ERPENTRY##', addedBy: 'Tally Data' },
  { id: 'LG-2', sr: 2, date: '30-11-2024', particulars: 'CGST OUTPUT : DIVINE', vchType: 'Journal', debit: '57,550', credit: '0', receiptType: 'GST', vchNo: '—', project: 'Swastik Divine', company: 'Swastik Realtors', instrumentType: 'NEFT', instrumentNo: '442109', instrumentDate: '30-11-2024', notes: 'CGST ledger allocation for Swastik Divine booking milestone.', addedBy: 'Tally Data' },
  { id: 'LG-3', sr: 3, date: '28-11-2024', particulars: 'Swastik Realtors Swastik Divine Master Escrow Account : 10443', vchType: 'Receipt', debit: '0', credit: '2,00,000', receiptType: 'Installment', vchNo: '—', project: 'Swastik Divine', company: 'Swastik Realtors', instrumentType: 'RTGS', instrumentNo: '890122', instrumentDate: '28-11-2024', notes: 'Booking installment received in Master Escrow Account.', addedBy: 'Anita K' },
  { id: 'LG-4', sr: 4, date: '28-11-2024', particulars: 'Swastik Realtors Swastik Divine Master Escrow Account : 10443', vchType: 'Receipt', debit: '0', credit: '8,00,000', receiptType: 'Installment', vchNo: '—', project: 'Swastik Divine', company: 'Swastik Realtors', instrumentType: 'Cheque', instrumentNo: '774310', instrumentDate: '28-11-2024', notes: 'Plinth stage installment cleared in escrow.', addedBy: 'Anita K' },
  { id: 'LG-5', sr: 5, date: '28-11-2024', particulars: 'Swastik Realtors Swastik Divine Master Escrow Account : 10443', vchType: 'Receipt', debit: '0', credit: '1,51,000', receiptType: 'Installment', vchNo: '—', project: 'Swastik Divine', company: 'Swastik Realtors', instrumentType: 'IMPS', instrumentNo: '662190', instrumentDate: '28-11-2024', notes: 'Balance milestone payment reconciled.', addedBy: 'Diksha P' },
];

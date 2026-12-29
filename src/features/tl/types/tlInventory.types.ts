export type InventoryAccordionId =
  | 'dynamic-pricing'
  | 'search-result'
  | 'unit-inventory'
  | 'car-inventory';

export type UnitStatusType =
  | 'Unsold'
  | 'Sold'
  | 'Sold (HO)'
  | 'Hold'
  | 'Blocked'
  | 'Refuge Area';

export type WingId = 'Wing A' | 'Wing B' | 'Wing C';

export type BhkFilterOption = 'All Bhk Types' | '1 Bhk' | '2 Bhk' | '3 Bhk';

export type UnitGridStatusFilter =
  | 'All Status'
  | 'Available'
  | 'Sold'
  | 'Tenant'
  | 'Refuge Area';

export type SearchResultColumnId =
  | 'srNo'
  | 'buildingWing'
  | 'unitNo'
  | 'minRate'
  | 'unitType'
  | 'unitHolding'
  | 'unitCategory'
  | 'unitArea'
  | 'bookingStatus';

export type LedgerColumnId =
  | 'sr'
  | 'date'
  | 'particulars'
  | 'vchType'
  | 'debit'
  | 'credit'
  | 'receiptType'
  | 'vchNo'
  | 'project'
  | 'action';

export interface InventoryUnitCell {
  id: string;
  wing: WingId;
  floor: number;
  unitNo: string;
  bhk: '1 Bhk' | '2 Bhk' | '3 Bhk';
  areaSqFt: number;
  status: UnitStatusType;
  ownerName?: string;
  mobile?: string;
  email?: string;
  agreementValue?: string;
  projectLabel?: string;
  isXl?: boolean;
  hasCar?: boolean;
}

export interface SearchInventoryRow {
  id: string;
  srNo: string;
  buildingWing: string;
  floor: number;
  unitNo: string;
  minRate: number;
  unitType: string;
  bhkKey: '1 BHK' | '2 BHK' | '3 BHK';
  unitHolding: 'SALE' | 'TENANT';
  unitCategory: 'Residential' | 'Commercial';
  unitArea: number;
  bookingStatus: 'UNSOLD' | 'BLOCKED';
}

export interface PaymentReceiptRow {
  id: string;
  srNo: number;
  voucherDate: string;
  credit: string;
  receipt: string;
}

export interface CustomerCommentRow {
  id: string;
  comment: string;
  status: string;
  addedBy: string;
  addedDate: string;
  reminder: string;
  editable?: boolean;
}

export interface LedgerTransactionRow {
  id: string;
  sr: number;
  date: string;
  particulars: string;
  vchType: 'Journal' | 'Receipt';
  debit: string;
  credit: string;
  receiptType: 'Transfer' | 'GST' | 'Installment';
  vchNo: string;
  project: string;
  company: string;
  instrumentType: string;
  instrumentNo: string;
  instrumentDate: string;
  notes: string;
  addedBy: string;
}

export interface ParkingSlotItem {
  id: string;
  code: string;
  tier: 'Premium' | 'Regular';
  status: 'Unsold' | 'Sold' | 'Tenant';
  isXl?: boolean;
}

export interface UnitSummaryGroup {
  id: string;
  label: string;
  pillClass: string;
  barColor: string;
  totalCount: number;
  areaCode: string;
  blocked: number;
  socBlocked: number;
  zeroPmt: number;
  underProcess: number;
  unregisteredSold: number;
  registeredSold: number;
  unsold: number;
}

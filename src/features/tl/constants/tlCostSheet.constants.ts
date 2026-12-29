export interface CostSheetChargeRow {
  id: string;
  label: string;
  amount: string;
}

export interface CostSheetPaymentRow {
  id: string;
  term: string;
}

export const GST_RATE_OPTIONS = ['Select GST', '0%', '5%', '6%'];
export const STAMP_DUTY_OPTIONS = ['Select Stamp Duty', '0%', '5%', '6%'];
export const PARKING_TYPE_OPTIONS = ['Select Parking', 'Premium', 'Regular'];

export const INITIAL_OTHER_CHARGES: CostSheetChargeRow[] = [
  {
    id: 'OC-1',
    label: 'Possession Charges\nMaintenance Charges',
    amount: '',
  },
];

export const INITIAL_PAYMENT_TERMS: CostSheetPaymentRow[] = [
  { id: 'PT-1', term: 'Token amount of 1LACS dated 18th Oct 2025' },
  { id: 'PT-2', term: '10% ,stamp duty 6% ,Reg Amount in 7-10Days' },
  { id: 'PT-3', term: 'Token amount of 1LACS dated 18th Oct 2025' },
];

export function parseNumericValue(raw: string): number {
  const cleaned = raw.replace(/[^\d.]/g, '');
  const parsed = Number.parseFloat(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function formatInrAmount(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) return '0';
  return Math.round(amount).toLocaleString('en-IN');
}

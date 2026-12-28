/**
 * @file leadExpandedConfig.ts
 * @description Constants, types, style tokens, and sample datasets for `LeadExpandedPage`.
 */
import { type LeadSourceContext } from '@/features/sales/components/LeadPreviewPanel';

export const SECTION_ORDER_EXPANDED = [
  'enquiry',
  'visit',
  'revisit',
  'booking',
  'payment',
  'registration',
  'cancellation',
] as const;

export type ExpandedSectionKey = (typeof SECTION_ORDER_EXPANDED)[number];

export const EXPANDED_CONTEXT_DEPTH: Record<LeadSourceContext, number> = {
  leads: 1,
  'tl-leads': 7,
  sitevisit: 2,
  revisit: 3,
  booking: 4,
  payment: 5,
  registration: 6,
  cancellation: 7,
  salesreport: 7,
  inventory: 7,
};

export const ALL_SECTIONS_LIST: ReadonlyArray<{ key: ExpandedSectionKey; label: string }> = [
  { key: 'enquiry', label: 'Lead Info' },
  { key: 'visit', label: 'Visit' },
  { key: 'revisit', label: 'Revisit' },
  { key: 'booking', label: 'Booking' },
  { key: 'payment', label: 'Payment' },
  { key: 'registration', label: 'Registration' },
  { key: 'cancellation', label: 'Cancellation' },
];

export const SUB_STATUSES: Record<string, string[]> = {
  'Callback': [
    'Follow up',
    'Plan Postponed',
    'To Schedule A Meeting',
    'Busy',
    'Not Reachable',
    'Not Answered',
    'Need More Info',
    'To Schedule Site Visit',
  ],
  'Schedule Meeting': ['On call', 'In Person', 'Online'],
  'Schedule Site Visit': ['First Visit', 'Revisit'],
  'Not Interested': ['Unmatched Budget', 'Different Location', 'Different Requirements'],
  'Drop': ['Wrong/Invalid No', 'Purchased From Others', 'Not looking', 'Ringing Not Received'],
  'Expression Of Interest': [],
};

export interface InstallmentItem {
  num: number;
  dueDate: string;
  dueAmount: string;
  mode: string;
  paymentDate: string;
  amountReceived: string;
  status: string;
}

export const SAMPLE_INSTALLMENTS: InstallmentItem[] = [
  { num: 1, dueDate: '15-Jan-2025', dueAmount: '₹5,00,000', mode: 'Cheque', paymentDate: '15-Jan-2025', amountReceived: '₹5,00,000', status: 'Paid' },
  { num: 2, dueDate: '15-Apr-2025', dueAmount: '₹10,00,000', mode: 'RTGS', paymentDate: '—', amountReceived: '—', status: 'Pending' },
  { num: 3, dueDate: '15-Jul-2025', dueAmount: '₹10,00,000', mode: 'Cheque', paymentDate: '—', amountReceived: '—', status: 'Pending' },
  { num: 4, dueDate: '15-Oct-2025', dueAmount: '₹10,00,000', mode: '—', paymentDate: '—', amountReceived: '—', status: 'Pending' },
  { num: 5, dueDate: '15-Jan-2026', dueAmount: '₹10,00,000', mode: '—', paymentDate: '—', amountReceived: '—', status: 'Pending' },
  { num: 6, dueDate: '15-Apr-2026', dueAmount: '₹10,00,000', mode: '—', paymentDate: '—', amountReceived: '—', status: 'Pending' },
];

export interface LeadExpandedSummary {
  id: string;
  name: string;
  phone: string;
  email: string;
  location: string;
  specs: string;
  assignedTo: string;
  assignedRole: string;
  created: string;
  modifiedBy: string;
  modifiedTime: string;
}

export const inputCls =
  'w-full h-10 bg-white border border-gray-200 rounded-xl px-3 text-xs font-bold text-[#60337C] placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all';
export const labelCls = 'block text-xs font-black text-[#60337C] mb-1';
export const selectCls =
  'w-full h-10 bg-white border border-gray-200 rounded-xl px-3 text-xs font-bold text-[#60337C] focus:outline-none focus:ring-2 focus:ring-purple-200 appearance-none cursor-pointer transition-all';

export const DELAY_TYPE_OPTIONS = [
  'Customer Requested Delay',
  'Internal Hold',
  'Post-Dated Cheque',
  'Awaiting Bank Clearance',
] as const;

export const GST_ROWS = [
  { stage: 'GST 1', amount: '₹1,20,000', dueDate: '15-Jan-2025', paidDate: '15-Jan-2025', status: 'Paid' },
  { stage: 'GST 2', amount: '₹1,20,000', dueDate: '15-Apr-2025', paidDate: '—', status: 'Pending' },
  { stage: 'GST 3', amount: '₹1,20,000', dueDate: '15-Jul-2025', paidDate: '—', status: 'Pending' },
  { stage: 'GST 4', amount: '₹1,20,000', dueDate: '15-Oct-2025', paidDate: '—', status: 'Pending' },
  { stage: 'GST 5', amount: '₹1,20,000', dueDate: '15-Jan-2026', paidDate: '—', status: 'Pending' },
] as const;

export const STATUTORY_PAYMENT_ROWS = [
  { type: 'Stamp Duty', amount: '₹2,40,000', status: 'Paid', date: '20-Jan-2025' },
  { type: 'Registration Charges', amount: '₹1,20,000', status: 'Pending', date: '—' },
  { type: 'Legal Charges', amount: '₹50,000', status: 'Pending', date: '—' },
  { type: 'Processing Charges', amount: '₹25,000', status: 'Paid', date: '20-Jan-2025' },
] as const;

export const REGISTRATION_ELIGIBILITY_ITEMS = [
  { label: 'Booking Amount Paid', done: true },
  { label: 'All Installments Cleared', done: false },
  { label: 'GST Fully Paid', done: false },
  { label: 'Stamp Duty Paid', done: true },
  { label: 'Registration Charges Paid', done: false },
  { label: 'No Outstanding Balance', done: false },
] as const;

export const MISSING_REGISTRATION_REQUIREMENTS = [
  'All Installments Cleared',
  'GST Fully Paid',
  'Registration Charges Paid',
  'No Outstanding Balance',
] as const;

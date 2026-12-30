import type { PreSalesLeadStatItem } from '@/features/presales/types/presalesLeads.types';
import type { RevisitColumnId } from '@/features/presales/types/presalesRevisit.types';
import type { SiteVisitTabId } from '@/features/presales/types/presalesSiteVisit.types';

export type TlRevisitMainTab = 'all-revisit' | 'report';

export type TlRevisitStatusValue =
  | 'Hot'
  | 'Warm'
  | 'Cold'
  | 'Lost'
  | 'Ready To Revisit';

export interface TlRevisitRecord {
  id: string;
  srNo: string;
  formNo: string;
  month: string;
  name: string;
  contact: string;
  maskedContact: string;
  requirements: string;
  budget: string;
  budgetBucket: string;
  revisitDate: string;
  noOfVisit: number;
  lastVisitDate: string;
  status: TlRevisitStatusValue;
  remarks: string;
  salesManager: string;
  source: string;
  filterSource: string;
  subSource: string;
  location: string;
  ageGroup: string;
  assignedTo: string;
}

export const TL_REVISIT_STATS: PreSalesLeadStatItem[] = [
  { id: 'scheduled', label: 'Scheduled', value: 12, trendText: '+5.2%', mobileTrendText: '+12%', isPositive: true, tone: 'blue' },
  { id: 'completed', label: 'Completed', value: 9, trendText: '+5.2%', mobileTrendText: '+5%', isPositive: true, tone: 'purple' },
  { id: 'missed', label: 'Missed', value: 3, trendText: '-5.2%', mobileTrendText: '-5%', isPositive: false, tone: 'pink' },
  { id: 'multi-revisit', label: 'Multi-Revisit', value: 4, trendText: '-5.2%', mobileTrendText: '-5%', isPositive: false, tone: 'orange' },
];

export const TL_REVISIT_STATUS_TABS: Array<{
  id: SiteVisitTabId;
  label: string;
  underlineClass: string;
}> = [
  { id: 'all', label: 'All', underlineClass: 'bg-gradient-to-r from-amber-400 via-purple-500 to-emerald-500' },
  { id: 'hot', label: 'Hot/Prospect', underlineClass: 'bg-[#EF4444]' },
  { id: 'warm', label: 'Warm/Interested', underlineClass: 'bg-[#F97316]' },
  { id: 'cold', label: 'Cold/Followup', underlineClass: 'bg-[#38BDF8]' },
  { id: 'lost', label: 'Lost/Dead', underlineClass: 'bg-[#9CA3AF]' },
  { id: 'ready-to-revisit', label: 'Ready To Revisit', underlineClass: 'bg-[#22C55E]' },
];

export const TL_DEFAULT_REVISIT_COLUMNS: RevisitColumnId[] = [
  'srNo',
  'name',
  'contact',
  'revisitDate',
  'noOfVisit',
  'lastVisitDate',
];

const SEED_REVISITS: Array<{
  id: string;
  srNo: string;
  formNo: string;
  name: string;
  contact: string;
  maskedContact: string;
  requirements: string;
  budget: string;
  budgetBucket: string;
  revisitDate: string;
  noOfVisit: number;
  lastVisitDate: string;
  status: TlRevisitStatusValue;
  location: string;
  ageGroup: string;
  filterSource: string;
  assignedTo: string;
}> = [
  { id: 'RV-3101', srNo: '#13123', formNo: 'F-901', name: 'Rahul Sharma', contact: '9820112413', maskedContact: '******2413', requirements: '1 BHK, 2 BHK', budget: '₹90L - ₹1.5 Cr', budgetBucket: '90 lacs - 1 Cr', revisitDate: '13/12/25', noOfVisit: 1, lastVisitDate: '1/12/25', status: 'Hot', location: 'Vikhroli', ageGroup: '18 to 25', filterSource: 'Marketing', assignedTo: 'Priya Shah' },
  { id: 'RV-3102', srNo: '#13124', formNo: 'F-902', name: 'Anita Desai', contact: '9820114321', maskedContact: '******4321', requirements: '1 BHK, 2 BHK', budget: '₹90L - ₹1.5 Cr', budgetBucket: '90 lacs - 1 Cr', revisitDate: '13/12/25', noOfVisit: 1, lastVisitDate: '1/12/25', status: 'Warm', location: 'Chembur', ageGroup: '26 to 35', filterSource: 'Pre-Sales', assignedTo: 'Debansh Roy' },
  { id: 'RV-3103', srNo: '#13125', formNo: 'F-903', name: 'Vikram Singh', contact: '9819009876', maskedContact: '******9876', requirements: '1 BHK, 2 BHK', budget: '₹90L - ₹1.5 Cr', budgetBucket: '71 lacs - 80 lacs', revisitDate: '13/12/25', noOfVisit: 2, lastVisitDate: '1/12/25', status: 'Cold', location: 'Ghatkopar', ageGroup: '36 to 45', filterSource: 'Referral', assignedTo: 'Rohan Tawde' },
  { id: 'RV-3104', srNo: '#13126', formNo: 'F-904', name: 'Meera Patel', contact: '9821445432', maskedContact: '******5432', requirements: '1 BHK, 2 BHK', budget: '₹90L - ₹1.5 Cr', budgetBucket: '81 lacs - 90 lacs', revisitDate: '13/12/25', noOfVisit: 1, lastVisitDate: '1/12/25', status: 'Lost', location: 'Thane', ageGroup: '46 to 55', filterSource: 'Channel Partner (CP)', assignedTo: 'Jaykant shirke' },
  { id: 'RV-3105', srNo: '#13127', formNo: 'F-905', name: 'Rahul Sharma', contact: '9820112413', maskedContact: '******2413', requirements: '1 BHK, 2 BHK', budget: '₹90L - ₹1.5 Cr', budgetBucket: '1.20 Cr & Above', revisitDate: '13/12/25', noOfVisit: 3, lastVisitDate: '1/12/25', status: 'Ready To Revisit', location: 'Vikhroli', ageGroup: '36 to 45', filterSource: 'Marketing', assignedTo: 'Kavya patil' },
  { id: 'RV-3106', srNo: '#13128', formNo: 'F-906', name: 'Karan Verma', contact: '9833221100', maskedContact: '******1100', requirements: '2 BHK', budget: '₹90L - ₹1.5 Cr', budgetBucket: '1.01 Cr - 1.20 Cr', revisitDate: '13/12/25', noOfVisit: 2, lastVisitDate: '1/12/25', status: 'Hot', location: 'Chembur', ageGroup: '18 to 25', filterSource: 'Developer Reference', assignedTo: 'Priya Shah' },
  { id: 'RV-3107', srNo: '#13129', formNo: 'F-907', name: 'Arjun Malhotra', contact: '9833117890', maskedContact: '******7890', requirements: '3 BHK', budget: '₹90L - ₹1.5 Cr', budgetBucket: '90 lacs - 1 Cr', revisitDate: '13/12/25', noOfVisit: 1, lastVisitDate: '1/12/25', status: 'Warm', location: 'Mulund', ageGroup: '56 +', filterSource: 'Pre-Sales', assignedTo: 'Debansh Roy' },
  { id: 'RV-3108', srNo: '#13130', formNo: 'F-908', name: 'Sneha Kulkarni', contact: '9820552413', maskedContact: '******2413', requirements: '1 BHK, 2 BHK', budget: '₹90L - ₹1.5 Cr', budgetBucket: '71 lacs - 80 lacs', revisitDate: '13/12/25', noOfVisit: 2, lastVisitDate: '1/12/25', status: 'Cold', location: 'Vikhroli', ageGroup: '26 to 35', filterSource: 'Marketing', assignedTo: 'Rohan Tawde' },
  { id: 'RV-3109', srNo: '#13131', formNo: 'F-909', name: 'Nikhil Dige', contact: '9820882413', maskedContact: '******2413', requirements: '1 BHK, 2 BHK', budget: '₹90L - ₹1.5 Cr', budgetBucket: '90 lacs - 1 Cr', revisitDate: '13/12/25', noOfVisit: 1, lastVisitDate: '1/12/25', status: 'Ready To Revisit', location: 'Ghatkopar', ageGroup: '18 to 25', filterSource: 'Referral', assignedTo: 'Kavya patil' },
];

export const INITIAL_TL_REVISITS: TlRevisitRecord[] = SEED_REVISITS.map((row) => ({
  ...row,
  month: 'December',
  remarks: 'Requested revised cost sheet & floor plan',
  salesManager: row.assignedTo,
  source: row.filterSource,
  subSource: 'Revisit Campaign',
}));

export const TL_REVISIT_REPORT_EXECS = [
  { executive: 'Priya Shah', scheduled: 4, completed: 3, missed: 0, multiRevisit: 1 },
  { executive: 'Debansh Roy', scheduled: 3, completed: 2, missed: 1, multiRevisit: 1 },
  { executive: 'Rohan Tawde', scheduled: 3, completed: 2, missed: 1, multiRevisit: 1 },
  { executive: 'Kavya Patil', scheduled: 2, completed: 2, missed: 1, multiRevisit: 1 },
];

export const REVISIT_STATUS_BADGE_MAP: Record<TlRevisitStatusValue, string> = {
  Hot: 'bg-[#FF5A5F] text-white',
  Warm: 'bg-[#FB923C] text-white',
  Cold: 'bg-[#8FD3F4] text-white',
  Lost: 'bg-[#C4C4C4] text-white',
  'Ready To Revisit': 'bg-[#22C55E] text-white',
};

export const REVISIT_BEFORE_REQ_COLS: RevisitColumnId[] = [
  'srNo',
  'formNo',
  'month',
  'name',
  'contact',
];

export const REVISIT_AFTER_REQ_COLS: RevisitColumnId[] = [
  'revisitDate',
  'noOfVisit',
  'lastVisitDate',
  'remarks',
  'salesManager',
  'source',
  'subSource',
];

export const REVISIT_COLUMN_RENDERERS: Record<
  RevisitColumnId,
  { header: string; render: (r: TlRevisitRecord) => string | number }
> = {
  srNo: { header: 'Sr. no', render: (r) => r.srNo },
  formNo: { header: 'Form No', render: (r) => r.formNo },
  month: { header: 'Month', render: (r) => r.month },
  name: { header: 'Client Name', render: (r) => r.name },
  contact: { header: 'Contact Number', render: (r) => r.maskedContact },
  revisitDate: { header: 'Revisit Date', render: (r) => r.revisitDate },
  noOfVisit: { header: 'Revisit Count', render: (r) => r.noOfVisit },
  lastVisitDate: { header: 'Last Visit Date', render: (r) => r.lastVisitDate },
  remarks: { header: 'Remarks', render: (r) => r.remarks },
  salesManager: { header: 'Sales Manager', render: (r) => r.salesManager },
  source: { header: 'Source', render: (r) => r.source },
  subSource: { header: 'Sub Source', render: (r) => r.subSource },
};

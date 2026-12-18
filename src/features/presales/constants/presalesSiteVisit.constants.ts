import type { PreSalesLeadStatItem } from '@/features/presales/types/presalesLeads.types';
import type {
  PreSalesSiteVisitRecord,
  SiteVisitColumnId,
  SiteVisitFilterKey,
  SiteVisitFilterState,
  SiteVisitTabId,
} from '@/features/presales/types/presalesSiteVisit.types';

export const PRESALES_SITE_VISIT_STATS: PreSalesLeadStatItem[] = [
  { id: 'visits-today', label: 'Visits Today', value: 30, mobileValue: 145, trendText: '+5.2%', mobileTrendText: '+12%', isPositive: true, tone: 'blue' },
  { id: 'visits-done', label: 'Visits Done', value: 12, mobileValue: 102, trendText: '+5.2%', mobileTrendText: '+5%', isPositive: true, tone: 'purple' },
  { id: 'pending-visits', label: 'Pending Visits', value: 18, mobileValue: 40, trendText: '-5.2%', mobileTrendText: '-5%', isPositive: false, tone: 'pink' },
  { id: 'not-interested', label: 'Not Interested', value: 20, mobileValue: 20, trendText: '-5.2%', mobileTrendText: '-5%', isPositive: false, tone: 'orange' },
];

export const SITE_VISIT_STATUS_TABS: Array<{
  id: SiteVisitTabId;
  label: string;
  underlineClass: string;
}> = [
  { id: 'all', label: 'All', underlineClass: 'bg-gradient-to-r from-amber-400 via-purple-500 to-emerald-500' },
  { id: 'hot', label: 'Hot/Prospect', underlineClass: 'bg-[#EF4444]' },
  { id: 'warm', label: 'Warm/Interested', underlineClass: 'bg-[#F97316]' },
  { id: 'cold', label: 'Cold/Followup', underlineClass: 'bg-[#38BDF8]' },
  { id: 'lost', label: 'Lost/Dead', underlineClass: 'bg-[#9CA3AF]' },
  { id: 'ready-to-revisit', label: 'Ready To revisit', underlineClass: 'bg-[#22C55E]' },
];

export const SITE_VISIT_COLUMN_OPTIONS: Array<{
  id: SiteVisitColumnId;
  label: string;
}> = [
  { id: 'srNo', label: 'Sr no' },
  { id: 'assignedTo', label: 'Assigned To' },
  { id: 'month', label: 'Month' },
  { id: 'date', label: 'Date' },
  { id: 'clientName', label: 'Client name' },
  { id: 'contactNumber', label: 'Contact Number' },
  { id: 'location', label: 'Location' },
  { id: 'configuration', label: 'Configuration' },
  { id: 'budget', label: 'Budget' },
  { id: 'source', label: 'Source' },
  { id: 'subSource', label: 'Sub Source' },
  { id: 'salesManager', label: 'Sales Manager' },
  { id: 'sourcingManager', label: 'Sourcing Manager' },
  { id: 'purpose', label: 'Purpose' },
  { id: 'oc', label: 'OC' },
  { id: 'loan', label: 'Loan' },
  { id: 'notes', label: 'Notes' },
];

export const DEFAULT_VISIBLE_SITE_VISIT_COLUMNS: SiteVisitColumnId[] = [
  'srNo',
  'date',
  'clientName',
  'contactNumber',
  'configuration',
  'source',
  'subSource',
];

export const SITE_VISIT_FILTER_SECTIONS: Array<{
  key: SiteVisitFilterKey;
  label: string;
  options: string[];
}> = [
  { key: 'location', label: 'Location', options: ['Vikhroli', 'Ghatkopar', 'Chembur', 'Thane', 'Mulund'] },
  { key: 'age', label: 'Age', options: ['18 to 25', '26 to 35', '36 to 45', '46 to 55', '56 +'] },
  { key: 'source', label: 'Source', options: ['Marketing', 'Pre-Sales', 'Referral', 'Channel Partner (CP)', 'Developer Reference'] },
  { key: 'budget', label: 'Budget', options: ['71 lacs - 80 lacs', '81 lacs - 90 lacs', '90 lacs - 1 Cr', '1.01 Cr - 1.20 Cr', '1.20 Cr & Above'] },
  { key: 'executive', label: 'Executive', options: ['Priya Shah', 'Debansh Roy', 'Rohan Tawde', 'Jaykant shirke', 'Kavya patil'] },
];

export const EMPTY_SITE_VISIT_FILTERS: SiteVisitFilterState = {
  location: [],
  age: [],
  source: [],
  budget: [],
  executive: [],
};

const BASE_ROWS: Array<Omit<PreSalesSiteVisitRecord, 'month' | 'configuration' | 'salesManager' | 'sourcingManager' | 'purpose' | 'oc' | 'loan' | 'notes'>> = [
  { id: 'LD-2401', srNo: '#13123', schVisit: 'Today', leadName: 'Rahul Sharma', contactNo: '1234567890', mobileMaskedContact: '****8765', requirements: '1 BHK, 2BHK', source: '99 Acres', filterSource: 'Marketing', subSource: '1rk Campaign', status: 'Hot', assignedTo: 'Priya Shah', location: 'Vikhroli', ageGroup: '18 to 25', budget: '71 lacs - 80 lacs' },
  { id: 'LD-2402', srNo: '#13124', schVisit: 'Today', leadName: 'Anita Desai', contactNo: '9820114321', mobileMaskedContact: '****4321', requirements: '3 BHK', source: 'Walk-in', filterSource: 'Pre-Sales', subSource: '3 BHK Campaign', status: 'Warm', assignedTo: 'Debansh Roy', location: 'Chembur', ageGroup: '26 to 35', budget: '90 lacs - 1 Cr' },
  { id: 'LD-2403', srNo: '#13125', schVisit: '20/12/2015', leadName: 'Vikram Singh', contactNo: '9819009876', mobileMaskedContact: '****9876', requirements: '1 Bhk', source: 'CP', filterSource: 'Channel Partner (CP)', subSource: '1rk Campaign', status: 'Cold', assignedTo: 'Rohan Tawde', location: 'Ghatkopar', ageGroup: '36 to 45', budget: '71 lacs - 80 lacs' },
  { id: 'LD-2404', srNo: '#13126', schVisit: '20/12/2015', leadName: 'Meera Patel', contactNo: '9821445432', mobileMaskedContact: '****5432', requirements: '2 BHK', source: '99 Acres', filterSource: 'Referral', subSource: '1rk Campaign', status: 'Lost', assignedTo: 'Jaykant shirke', location: 'Thane', ageGroup: '46 to 55', budget: '81 lacs - 90 lacs' },
  { id: 'LD-2405', srNo: '#13127', schVisit: '20/12/2015', leadName: 'Rahul Sharma', contactNo: '1234567890', mobileMaskedContact: '****7890', requirements: 'Jodi', source: '99 Acres', filterSource: 'Marketing', subSource: '2 BHK Campaign', status: 'Ready To ReVisit', assignedTo: 'Kavya patil', location: 'Vikhroli', ageGroup: '36 to 45', budget: '1.20 Cr & Above' },
  { id: 'LD-2406', srNo: '#13128', schVisit: 'Today', leadName: 'Rahul Sharma', contactNo: '1234567890', mobileMaskedContact: '****7890', requirements: '1 BHK, 2BHK', source: '99 Acres', filterSource: 'Developer Reference', subSource: '1rk Campaign', status: 'Hot', assignedTo: 'Priya Shah', location: 'Chembur', ageGroup: '18 to 25', budget: '90 lacs - 1 Cr' },
  { id: 'LD-2407', srNo: '#13129', schVisit: 'Today', leadName: 'Arjun Malhotra', contactNo: '9833117890', mobileMaskedContact: '****7890', requirements: '3 BHK', source: '99 Acres', filterSource: 'Pre-Sales', subSource: '3 BHK Campaign', status: 'Warm', assignedTo: 'Debansh Roy', location: 'Mulund', ageGroup: '56 +', budget: '1.01 Cr - 1.20 Cr' },
  { id: 'LD-2408', srNo: '#13130', schVisit: '20/12/2015', leadName: 'Rahul Sharma', contactNo: '1234567890', mobileMaskedContact: '****7890', requirements: '1 Bhk', source: '99 Acres', filterSource: 'Marketing', subSource: '1rk Campaign', status: 'Cold', assignedTo: 'Rohan Tawde', location: 'Vikhroli', ageGroup: '26 to 35', budget: '71 lacs - 80 lacs' },
  { id: 'LD-2409', srNo: '#13131', schVisit: '20/12/2015', leadName: 'Rahul Sharma', contactNo: '1234567890', mobileMaskedContact: '****7890', requirements: '2 BHK', source: '99 Acres', filterSource: 'Referral', subSource: '1rk Campaign', status: 'Lost', assignedTo: 'Jaykant shirke', location: 'Chembur', ageGroup: '36 to 45', budget: '81 lacs - 90 lacs' },
  { id: 'LD-2410', srNo: '#13132', schVisit: '20/12/2015', leadName: 'Rahul Sharma', contactNo: '1234567890', mobileMaskedContact: '****7890', requirements: 'Jodi', source: '99 Acres', filterSource: 'Marketing', subSource: '2 BHK Campaign', status: 'Ready To ReVisit', assignedTo: 'Kavya patil', location: 'Ghatkopar', ageGroup: '18 to 25', budget: '90 lacs - 1 Cr' },
];

export const INITIAL_PRESALES_SITE_VISITS: PreSalesSiteVisitRecord[] = BASE_ROWS.map((row) => ({
  ...row,
  month: 'December',
  configuration: row.requirements,
  salesManager: row.assignedTo,
  sourcingManager: 'Rohan Joshi',
  purpose: 'Self Use',
  oc: 'Available',
  loan: 'Eligible',
  notes: 'Scheduled site visit',
}));

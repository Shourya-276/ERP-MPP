import type {
  LeadFilterSectionKey,
  LeadStatusTabId,
  PreSalesLeadColumnId,
  PreSalesLeadFilterState,
  PreSalesLeadRecord,
  PreSalesLeadStatItem,
} from '@/features/presales/types/presalesLeads.types';

export const PRESALES_LEADS_STATS: PreSalesLeadStatItem[] = [
  { id: 'new-leads', label: 'New Leads', value: 145, trendText: '+5.2%', mobileTrendText: '+12%', isPositive: true, tone: 'blue' },
  { id: 'calls-done', label: 'Calls Done', value: 102, trendText: '+5.2%', mobileTrendText: '+5%', isPositive: true, tone: 'purple' },
  { id: 'not-answered', label: 'Not Answered', value: 40, trendText: '-5.2%', mobileTrendText: '-5%', isPositive: false, tone: 'pink' },
  { id: 'not-interested', label: 'Not Interested', value: 20, trendText: '-5.2%', mobileTrendText: '-5%', isPositive: false, tone: 'orange' },
];

export const LEAD_STATUS_TABS: Array<{
  id: LeadStatusTabId;
  label: string;
  underlineClass: string;
}> = [
  { id: 'all', label: 'All', underlineClass: 'bg-gradient-to-r from-amber-400 via-purple-500 to-emerald-500' },
  { id: 'hot', label: 'Hot/Prospect', underlineClass: 'bg-[#EF4444]' },
  { id: 'warm', label: 'Warm/Interested', underlineClass: 'bg-[#F97316]' },
  { id: 'cold', label: 'Cold/Followup', underlineClass: 'bg-[#38BDF8]' },
  { id: 'lost', label: 'Lost/Dead', underlineClass: 'bg-[#9CA3AF]' },
  { id: 'ready-to-visit', label: 'Ready To visit', underlineClass: 'bg-[#22C55E]' },
];

export const COLUMN_MODIFIER_OPTIONS: Array<{
  id: PreSalesLeadColumnId;
  label: string;
}> = [
  { id: 'srNo', label: 'Sr no' },
  { id: 'month', label: 'Month' },
  { id: 'date', label: 'Date' },
  { id: 'clientName', label: 'Client name' },
  { id: 'contactNumber', label: 'Contact Number' },
  { id: 'location', label: 'Location' },
  { id: 'configuration', label: 'Configuration' },
  { id: 'source', label: 'Source' },
  { id: 'subSource', label: 'Sub Source' },
  { id: 'salesManager', label: 'Sales Manager' },
  { id: 'sourcingManager', label: 'Sourcing Manager' },
  { id: 'purpose', label: 'Purpose' },
  { id: 'oc', label: 'OC' },
  { id: 'loan', label: 'Loan' },
  { id: 'notes', label: 'Notes' },
];

export const DEFAULT_VISIBLE_LEAD_COLUMNS: PreSalesLeadColumnId[] = [
  'srNo',
  'date',
  'clientName',
  'contactNumber',
  'source',
  'subSource',
];

export const LEAD_FILTER_SECTIONS: Array<{
  key: LeadFilterSectionKey;
  label: string;
  options: string[];
}> = [
  { key: 'location', label: 'Location', options: ['Vikhroli', 'Ghatkopar', 'Chembur', 'Thane', 'Mulund'] },
  { key: 'age', label: 'Age', options: ['18 to 25', '26 to 35', '36 to 45', '46 to 55', '56 +'] },
  { key: 'source', label: 'Source', options: ['Marketing', 'Pre-Sales', 'Referral', 'Channel Partner (CP)', 'Developer Reference'] },
  { key: 'budget', label: 'Budget', options: ['71 lacs - 80 lacs', '81 lacs - 90 lacs', '90 lacs - 1 Cr', '1.01 Cr - 1.20 Cr', '1.20 Cr & Above'] },
];

export const EMPTY_LEAD_FILTERS: PreSalesLeadFilterState = {
  location: '',
  age: '',
  source: '',
  budget: '',
};

const BASE_ROWS: Array<Omit<PreSalesLeadRecord, 'month' | 'configuration' | 'salesManager' | 'sourcingManager' | 'purpose' | 'oc' | 'loan'>> = [
  { id: 'LD-2401', srNo: '#13123', date: 'Today', leadName: 'Rahul Sharma', contactNo: '1234567890', mobileMaskedContact: '****6789', remarksTitle: 'Call Back', remarksSubtitle: 'Not Answered', source: '99 Acres', filterSource: 'Marketing', subSource: '1rk Campaign', status: 'Hot', location: 'Vikhroli', ageGroup: '26 to 35', budget: '71 lacs - 80 lacs', notes: 'Follow up at 5 PM' },
  { id: 'LD-2402', srNo: '#13124', date: 'Today', leadName: 'Anita Desai', contactNo: '9820114321', mobileMaskedContact: '****4321', remarksTitle: 'Not Answered', remarksSubtitle: 'Ring no response', source: 'Walk-in', filterSource: 'Pre-Sales', subSource: 'Pole branding', status: 'Warm', location: 'Chembur', ageGroup: '18 to 25', budget: '81 lacs - 90 lacs', notes: 'Requested brochure' },
  { id: 'LD-2403', srNo: '#13125', date: 'Yesterday', leadName: 'Vikram Singh', contactNo: '9819009876', mobileMaskedContact: '****9876', remarksTitle: 'Follow-up needed', remarksSubtitle: 'Busy on call', source: 'CP', filterSource: 'Channel Partner (CP)', subSource: '-', status: 'Cold', location: 'Ghatkopar', ageGroup: '36 to 45', budget: '90 lacs - 1 Cr', notes: 'Compare 2BHK price' },
  { id: 'LD-2404', srNo: '#13126', date: 'Today', leadName: 'Meera Patel', contactNo: '9821445432', mobileMaskedContact: '****5432', remarksTitle: 'Interested in 2BHK', remarksSubtitle: 'Confirmed slot', source: '99 Acres', filterSource: 'Marketing', subSource: '1rk Campaign', status: 'Ready To Visit', location: 'Thane', ageGroup: '26 to 35', budget: '1.01 Cr - 1.20 Cr', notes: 'Weekend site visit' },
  { id: 'LD-2405', srNo: '#13127', date: '20/12/2015', leadName: 'Rahul Sharma', contactNo: '1234567890', mobileMaskedContact: '****7890', remarksTitle: 'Call Back', remarksSubtitle: 'Not Answered', source: '99 Acres', filterSource: 'Referral', subSource: '1rk Campaign', status: 'Hot', location: 'Vikhroli', ageGroup: '18 to 25', budget: '71 lacs - 80 lacs', notes: 'Call back tomorrow' },
  { id: 'LD-2406', srNo: '#13128', date: '20/12/2015', leadName: 'Rahul Sharma', contactNo: '1234567890', mobileMaskedContact: '****7890', remarksTitle: 'Call Back', remarksSubtitle: 'Not Answered', source: '99 Acres', filterSource: 'Developer Reference', subSource: '1rk Campaign', status: 'Warm', location: 'Mulund', ageGroup: '46 to 55', budget: '1.20 Cr & Above', notes: 'Prefers higher floor' },
  { id: 'LD-2407', srNo: '#13129', date: 'Yesterday', leadName: 'Arjun Malhotra', contactNo: '9833117890', mobileMaskedContact: '****7890', remarksTitle: 'Not Interested', remarksSubtitle: 'Budget mismatch', source: '99 Acres', filterSource: 'Pre-Sales', subSource: '1rk Campaign', status: 'Lost', location: 'Chembur', ageGroup: '56 +', budget: '71 lacs - 80 lacs', notes: 'Closed for now' },
  { id: 'LD-2408', srNo: '#13130', date: '20/12/2015', leadName: 'Rahul Sharma', contactNo: '1234567890', mobileMaskedContact: '****7890', remarksTitle: 'Call Back', remarksSubtitle: 'Not Answered', source: '99 Acres', filterSource: 'Marketing', subSource: '1rk Campaign', status: 'Cold', location: 'Ghatkopar', ageGroup: '26 to 35', budget: '81 lacs - 90 lacs', notes: 'Second attempt' },
  { id: 'LD-2409', srNo: '#13131', date: '20/12/2015', leadName: 'Rahul Sharma', contactNo: '1234567890', mobileMaskedContact: '****7890', remarksTitle: 'Call Back', remarksSubtitle: 'Not Answered', source: '99 Acres', filterSource: 'Pre-Sales', subSource: '1rk Campaign', status: 'Ready To Visit', location: 'Vikhroli', ageGroup: '36 to 45', budget: '90 lacs - 1 Cr', notes: 'Morning visit' },
  { id: 'LD-2410', srNo: '#13132', date: 'Today', leadName: 'Rahul Sharma', contactNo: '1234567890', mobileMaskedContact: '****7890', remarksTitle: 'Call Back', remarksSubtitle: 'Not Answered', source: '99 Acres', filterSource: 'Channel Partner (CP)', subSource: '1rk Campaign', status: 'Warm', location: 'Thane', ageGroup: '18 to 25', budget: '1.01 Cr - 1.20 Cr', notes: 'Send floor plan' },
];

export const INITIAL_PRESALES_LEADS: PreSalesLeadRecord[] = BASE_ROWS.map((row) => ({
  ...row,
  month: 'December',
  configuration: '2 BHK',
  salesManager: 'Priya Nair',
  sourcingManager: 'Rohan Joshi',
  purpose: 'Self Use',
  oc: 'Available',
  loan: 'Eligible',
}));

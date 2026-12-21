import type {
  PreSalesRevisitRecord,
  RevisitColumnId,
  RevisitTabId,
} from '../types/presalesRevisit.types';

export const REVISIT_TABS: Array<{ id: RevisitTabId; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'my-leads', label: 'My Leads' },
  { id: 'team-leads', label: 'Team Leads' },
  { id: 'unassigned', label: 'Unassigned' },
  { id: 'deleted', label: 'Deleted' },
];

export const REVISIT_COLUMN_OPTIONS: Array<{
  id: RevisitColumnId;
  label: string;
}> = [
  { id: 'srNo', label: 'Sr no' },
  { id: 'formNo', label: 'Form No' },
  { id: 'month', label: 'Month' },
  { id: 'lastVisitDate', label: 'Last Visit Date' },
  { id: 'revisitDate', label: 'Revisit Date' },
  { id: 'name', label: 'Name' },
  { id: 'contact', label: 'Contact' },
  { id: 'remarks', label: 'Remarks' },
  { id: 'salesManager', label: 'Sales Manager' },
  { id: 'source', label: 'Source' },
  { id: 'subSource', label: 'Sub Source' },
  { id: 'noOfVisit', label: 'No. of Visit' },
];

export const DEFAULT_VISIBLE_REVISIT_COLUMNS: RevisitColumnId[] = [
  'srNo',
  'name',
  'contact',
  'revisitDate',
  'noOfVisit',
  'lastVisitDate',
];

const CATEGORIES: Array<Exclude<RevisitTabId, 'all'>> = [
  'my-leads',
  'team-leads',
  'my-leads',
  'unassigned',
  'team-leads',
  'my-leads',
  'deleted',
  'team-leads',
  'my-leads',
];

const LOCATIONS = ['Vikhroli', 'Chembur', 'Ghatkopar', 'Thane', 'Mulund'];
const AGES = ['18 to 25', '26 to 35', '36 to 45', '46 to 55', '56 +'];
const FILTER_SOURCES = [
  'Marketing',
  'Pre-Sales',
  'Referral',
  'Channel Partner (CP)',
  'Developer Reference',
];
const BUDGET_BUCKETS = [
  '71 lacs - 80 lacs',
  '81 lacs - 90 lacs',
  '90 lacs - 1 Cr',
  '1.01 Cr - 1.20 Cr',
  '1.20 Cr & Above',
];

export const INITIAL_PRESALES_REVISITS: PreSalesRevisitRecord[] = Array.from(
  { length: 9 },
  (_, idx) => ({
    id: `RV-${13123 + idx}`,
    srNo: '#13123',
    formNo: `FRM-${401 + idx}`,
    month: 'December',
    clientName: idx === 1 ? 'Anita Desai' : idx === 2 ? 'Vikram Singh' : 'Rahul Sharma',
    contactNumber: '******2413',
    assignedTo: CATEGORIES[idx] === 'unassigned' ? 'Unassigned' : 'Sonali raut',
    budget: '₹90L - ₹1.5 Cr',
    budgetBucket: BUDGET_BUCKETS[idx % BUDGET_BUCKETS.length],
    revisitDate: '13/12/25',
    revisitCount: 1,
    lastVisitDate: '1/12/25',
    status: 'Not Booked',
    requirement: '1 BHK, 2 BHK',
    remarks: 'Evaluating options',
    salesManager: 'Sonali raut',
    source: '99 Acres',
    filterSource: FILTER_SOURCES[idx % FILTER_SOURCES.length],
    subSource: '1rk Campaign',
    location: LOCATIONS[idx % LOCATIONS.length],
    ageGroup: AGES[idx % AGES.length],
    category: CATEGORIES[idx],
  })
);

export type LeadStatusValue = 'Hot' | 'Warm' | 'Cold' | 'Lost' | 'Ready To Visit';

export type LeadStatusTabId =
  | 'all'
  | 'hot'
  | 'warm'
  | 'cold'
  | 'lost'
  | 'ready-to-visit';

export type PreSalesLeadColumnId =
  | 'srNo'
  | 'month'
  | 'date'
  | 'clientName'
  | 'contactNumber'
  | 'location'
  | 'configuration'
  | 'source'
  | 'subSource'
  | 'salesManager'
  | 'sourcingManager'
  | 'purpose'
  | 'oc'
  | 'loan'
  | 'notes';

export type LeadFilterSectionKey = 'location' | 'age' | 'source' | 'budget';

export interface PreSalesLeadFilterState {
  location: string;
  age: string;
  source: string;
  budget: string;
}

export interface PreSalesLeadRecord {
  id: string;
  srNo: string;
  month: string;
  date: string;
  leadName: string;
  contactNo: string;
  mobileMaskedContact: string;
  remarksTitle: string;
  remarksSubtitle: string;
  source: string;
  filterSource: string;
  subSource: string;
  status: LeadStatusValue;
  location: string;
  ageGroup: string;
  budget: string;
  configuration: string;
  salesManager: string;
  sourcingManager: string;
  purpose: string;
  oc: string;
  loan: string;
  notes: string;
}

export interface PreSalesLeadStatItem {
  id: string;
  label: string;
  value: number;
  mobileValue?: number;
  trendText: string;
  mobileTrendText: string;
  isPositive: boolean;
  tone: 'blue' | 'purple' | 'pink' | 'orange';
}

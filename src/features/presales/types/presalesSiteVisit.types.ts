export type SiteVisitStatusValue =
  | 'Hot'
  | 'Warm'
  | 'Cold'
  | 'Lost'
  | 'Ready To ReVisit'
  | 'Ready To Visit';

export type SiteVisitTabId =
  | 'all'
  | 'hot'
  | 'warm'
  | 'cold'
  | 'lost'
  | 'ready-to-revisit';

export type SiteVisitColumnId =
  | 'srNo'
  | 'assignedTo'
  | 'month'
  | 'date'
  | 'clientName'
  | 'contactNumber'
  | 'location'
  | 'configuration'
  | 'budget'
  | 'source'
  | 'subSource'
  | 'salesManager'
  | 'sourcingManager'
  | 'purpose'
  | 'oc'
  | 'loan'
  | 'notes';

export type SiteVisitFilterKey =
  | 'location'
  | 'age'
  | 'source'
  | 'budget'
  | 'executive';

export type SiteVisitFilterState = Record<SiteVisitFilterKey, string[]>;

export interface PreSalesSiteVisitRecord {
  id: string;
  srNo: string;
  schVisit: string;
  leadName: string;
  contactNo: string;
  mobileMaskedContact: string;
  requirements: string;
  source: string;
  filterSource: string;
  subSource: string;
  status: SiteVisitStatusValue;
  assignedTo: string;
  month: string;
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

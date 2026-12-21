export type RevisitTabId =
  | 'all'
  | 'my-leads'
  | 'team-leads'
  | 'unassigned'
  | 'deleted';

export type RevisitColumnId =
  | 'srNo'
  | 'formNo'
  | 'month'
  | 'lastVisitDate'
  | 'revisitDate'
  | 'name'
  | 'contact'
  | 'remarks'
  | 'salesManager'
  | 'source'
  | 'subSource'
  | 'noOfVisit';

export interface PreSalesRevisitRecord {
  id: string;
  srNo: string;
  formNo: string;
  month: string;
  clientName: string;
  contactNumber: string;
  assignedTo: string;
  budget: string;
  budgetBucket: string;
  revisitDate: string;
  revisitCount: number;
  lastVisitDate: string;
  status: 'Not Booked' | 'Booked';
  requirement: string;
  remarks: string;
  salesManager: string;
  source: string;
  filterSource: string;
  subSource: string;
  location: string;
  ageGroup: string;
  category: Exclude<RevisitTabId, 'all'>;
}

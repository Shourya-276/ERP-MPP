import type { PreviewLead } from '@/features/sales/lead-preview/leadPreviewConfig';
import type { PreSalesLeadFilterState } from '../types/presalesLeads.types';
import type {
  PreSalesRevisitRecord,
  RevisitTabId,
} from '../types/presalesRevisit.types';

export function toRevisitPreviewLead(
  record: PreSalesRevisitRecord
): PreviewLead {
  return {
    id: record.srNo || record.id,
    name: record.clientName,
    phone: record.contactNumber,
    location: record.location,
    source: record.source,
    subSource: record.subSource,
    status: record.status,
    budget: record.budget,
    configuration: record.requirement,
    assignedTo: record.assignedTo,
    revisitDate: record.revisitDate,
    lastVisitDate: record.lastVisitDate,
    revisitCount: String(record.revisitCount),
    salesManager: record.salesManager,
    remarks: record.remarks,
  };
}

export function filterRevisits(
  records: PreSalesRevisitRecord[],
  activeTab: RevisitTabId,
  searchQuery: string,
  filters: PreSalesLeadFilterState
): PreSalesRevisitRecord[] {
  const q = searchQuery.trim().toLowerCase();

  return records.filter((record) => {
    if (activeTab !== 'all' && record.category !== activeTab) return false;
    if (filters.location && record.location !== filters.location) return false;
    if (filters.age && record.ageGroup !== filters.age) return false;
    if (filters.source && record.filterSource !== filters.source) return false;
    if (filters.budget && record.budgetBucket !== filters.budget) return false;

    if (!q) return true;
    return (
      record.clientName.toLowerCase().includes(q) ||
      record.srNo.toLowerCase().includes(q) ||
      record.id.toLowerCase().includes(q) ||
      record.assignedTo.toLowerCase().includes(q)
    );
  });
}

export function buildRevisitsCsv(records: PreSalesRevisitRecord[]): string {
  const headers = [
    'Lead ID',
    'Sr No',
    'Client Name',
    'Contact Number',
    'Assigned To',
    'Budget',
    'Revisit Date',
    'Revisit Count',
    'Last Visit Date',
    'Status',
    'Requirement',
  ];

  const rows = records.map((r) => [
    r.id,
    r.srNo,
    r.clientName,
    r.contactNumber,
    r.assignedTo,
    r.budget,
    r.revisitDate,
    String(r.revisitCount),
    r.lastVisitDate,
    r.status,
    r.requirement,
  ]);

  const escapeCell = (val: string) => `"${val.replace(/"/g, '""')}"`;
  return [headers, ...rows]
    .map((row) => row.map(escapeCell).join(','))
    .join('\n');
}

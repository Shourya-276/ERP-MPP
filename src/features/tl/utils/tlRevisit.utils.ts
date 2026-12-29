import type {
  SiteVisitFilterState,
  SiteVisitTabId,
} from '@/features/presales/types/presalesSiteVisit.types';
import type { PreviewLead } from '@/features/sales/lead-preview/leadPreviewConfig';
import type { CostSheetLead } from '@/features/sales/cost-sheet/costSheetHelpers';
import type { TlRevisitRecord } from '../constants/tlRevisit.constants';

export function toTlRevisitPreviewLead(record: TlRevisitRecord): PreviewLead {
  return {
    id: record.srNo || record.id,
    name: record.name,
    phone: record.contact,
    location: record.location,
    source: record.source,
    subSource: record.subSource,
    status: record.status,
    budget: record.budget,
    configuration: record.requirements,
    assignedTo: record.assignedTo,
    schVisit: record.revisitDate,
    salesManager: record.salesManager,
    notes: record.remarks,
  };
}

export function toTlCostSheetLead(record: TlRevisitRecord): CostSheetLead {
  return {
    id: record.srNo || record.id,
    name: record.name,
    client: record.name,
    customer: record.name,
    phone: record.contact,
    requirements: record.requirements,
    budget: record.budget,
  };
}

const matchesStatusTab = (
  record: TlRevisitRecord,
  tab: SiteVisitTabId
): boolean => {
  if (tab === 'all') return true;
  if (tab === 'hot') return record.status === 'Hot';
  if (tab === 'warm') return record.status === 'Warm';
  if (tab === 'cold') return record.status === 'Cold';
  if (tab === 'lost') return record.status === 'Lost';
  return record.status === 'Ready To Revisit';
};

export function filterTlRevisits(
  records: TlRevisitRecord[],
  activeTab: SiteVisitTabId,
  searchQuery: string,
  filters: SiteVisitFilterState
): TlRevisitRecord[] {
  const q = searchQuery.trim().toLowerCase();

  return records.filter((record) => {
    if (!matchesStatusTab(record, activeTab)) return false;

    if (
      filters.location.length > 0 &&
      !filters.location.includes(record.location)
    ) {
      return false;
    }
    if (filters.age.length > 0 && !filters.age.includes(record.ageGroup)) {
      return false;
    }
    if (
      filters.source.length > 0 &&
      !filters.source.includes(record.filterSource)
    ) {
      return false;
    }
    if (
      filters.budget.length > 0 &&
      !filters.budget.includes(record.budgetBucket)
    ) {
      return false;
    }
    if (
      filters.executive.length > 0 &&
      !filters.executive.includes(record.assignedTo)
    ) {
      return false;
    }

    if (!q) return true;
    return (
      record.name.toLowerCase().includes(q) ||
      record.srNo.toLowerCase().includes(q) ||
      record.id.toLowerCase().includes(q) ||
      record.requirements.toLowerCase().includes(q) ||
      record.source.toLowerCase().includes(q)
    );
  });
}

export function buildTlRevisitsCsv(records: TlRevisitRecord[]): string {
  const headers = [
    'Sr No',
    'Form No',
    'Client Name',
    'Contact Number',
    'Requirement',
    'Budget',
    'Revisit Date',
    'Revisit Count',
    'Last Visit Date',
    'Status',
    'Sales Manager',
    'Source',
  ];

  const escape = (val: string | number) =>
    `"${String(val).replace(/"/g, '""')}"`;

  const rows = records.map((r) =>
    [
      r.srNo,
      r.formNo,
      r.name,
      r.contact,
      r.requirements,
      r.budget,
      r.revisitDate,
      r.noOfVisit,
      r.lastVisitDate,
      r.status,
      r.salesManager,
      r.source,
    ]
      .map(escape)
      .join(',')
  );

  return [headers.map(escape).join(','), ...rows].join('\n');
}

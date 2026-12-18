import type {
  PreSalesSiteVisitRecord,
  SiteVisitFilterState,
  SiteVisitTabId,
} from '@/features/presales/types/presalesSiteVisit.types';

const matchesTab = (
  record: PreSalesSiteVisitRecord,
  tab: SiteVisitTabId
): boolean => {
  if (tab === 'all') return true;
  if (tab === 'hot') return record.status === 'Hot';
  if (tab === 'warm') return record.status === 'Warm';
  if (tab === 'cold') return record.status === 'Cold';
  if (tab === 'lost') return record.status === 'Lost';
  return (
    record.status === 'Ready To ReVisit' || record.status === 'Ready To Visit'
  );
};

export function filterSiteVisits(
  records: PreSalesSiteVisitRecord[],
  activeTab: SiteVisitTabId,
  searchQuery: string,
  filters: SiteVisitFilterState
): PreSalesSiteVisitRecord[] {
  const q = searchQuery.trim().toLowerCase();

  return records.filter((record) => {
    if (!matchesTab(record, activeTab)) return false;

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
    if (filters.budget.length > 0 && !filters.budget.includes(record.budget)) {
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
      record.leadName.toLowerCase().includes(q) ||
      record.srNo.toLowerCase().includes(q) ||
      record.id.toLowerCase().includes(q) ||
      record.requirements.toLowerCase().includes(q) ||
      record.source.toLowerCase().includes(q)
    );
  });
}

export function buildSiteVisitsCsv(records: PreSalesSiteVisitRecord[]): string {
  const headers = [
    'Lead ID',
    'Sr No',
    'Sch. Visit',
    'Lead Name',
    'Contact No',
    'Requirements',
    'Source',
    'Sub Source',
    'Status',
    'Executive',
    'Location',
    'Budget',
  ];

  const rows = records.map((r) => [
    r.id,
    r.srNo,
    r.schVisit,
    r.leadName,
    r.contactNo,
    r.requirements,
    r.source,
    r.subSource,
    r.status,
    r.assignedTo,
    r.location,
    r.budget,
  ]);

  const escapeCell = (value: string) => `"${value.replace(/"/g, '""')}"`;
  return [headers, ...rows]
    .map((line) => line.map(escapeCell).join(','))
    .join('\n');
}

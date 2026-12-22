import type { PreviewLead } from '@/features/sales/lead-preview/leadPreviewConfig';
import type {
  LeadStatusTabId,
  LeadStatusValue,
  PreSalesLeadFilterState,
  PreSalesLeadRecord,
} from '@/features/presales/types/presalesLeads.types';

export function toPreSalesPreviewLead(lead: PreSalesLeadRecord): PreviewLead {
  return {
    id: lead.srNo || lead.id,
    name: lead.leadName,
    phone: lead.contactNo,
    location: lead.location,
    source: lead.source,
    subSource: lead.subSource,
    status: lead.status,
    budget: lead.budget,
    configuration: lead.configuration,
    remarks: `${lead.remarksTitle}\n${lead.remarksSubtitle}`,
    notes: lead.notes,
  };
}

const TAB_TO_STATUS: Record<Exclude<LeadStatusTabId, 'all'>, LeadStatusValue> = {
  hot: 'Hot',
  warm: 'Warm',
  cold: 'Cold',
  lost: 'Lost',
  'ready-to-visit': 'Ready To Visit',
};

export function filterPreSalesLeads(
  leads: PreSalesLeadRecord[],
  activeTab: LeadStatusTabId,
  searchQuery: string,
  filters: PreSalesLeadFilterState
): PreSalesLeadRecord[] {
  const q = searchQuery.trim().toLowerCase();

  return leads.filter((lead) => {
    if (activeTab !== 'all' && lead.status !== TAB_TO_STATUS[activeTab]) {
      return false;
    }
    if (filters.location && lead.location !== filters.location) return false;
    if (filters.age && lead.ageGroup !== filters.age) return false;
    if (filters.source && lead.filterSource !== filters.source) return false;
    if (filters.budget && lead.budget !== filters.budget) return false;

    if (!q) return true;
    return (
      lead.leadName.toLowerCase().includes(q) ||
      lead.srNo.toLowerCase().includes(q) ||
      lead.id.toLowerCase().includes(q) ||
      lead.source.toLowerCase().includes(q)
    );
  });
}

export function buildLeadsCsv(leads: PreSalesLeadRecord[]): string {
  const headers = [
    'Lead ID',
    'Sr No',
    'Date',
    'Lead Name',
    'Contact No',
    'Remarks',
    'Source',
    'Sub Source',
    'Status',
    'Location',
    'Budget',
  ];
  const rows = leads.map((lead) => [
    lead.id,
    lead.srNo,
    lead.date,
    lead.leadName,
    lead.contactNo,
    `${lead.remarksTitle} - ${lead.remarksSubtitle}`,
    lead.source,
    lead.subSource,
    lead.status,
    lead.location,
    lead.budget,
  ]);

  const escapeCell = (value: string) => `"${value.replace(/"/g, '""')}"`;
  return [headers, ...rows]
    .map((line) => line.map(escapeCell).join(','))
    .join('\n');
}

export function parseCsvToLeads(
  csvText: string,
  existingCount: number
): PreSalesLeadRecord[] {
  const lines = csvText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length <= 1) return [];

  return lines.slice(1).map((line, index) => {
    const cells = line.split(',').map((cell) => cell.replace(/^"|"$/g, '').trim());
    const seq = existingCount + index + 1;
    const phone = cells[4] || '9820000000';
    return {
      id: cells[0] || `LD-${2500 + seq}`,
      srNo: cells[1] || `#${13200 + seq}`,
      month: 'December',
      date: cells[2] || 'Today',
      leadName: cells[3] || `Lead ${seq}`,
      contactNo: phone,
      mobileMaskedContact: `****${phone.slice(-4)}`,
      remarksTitle: cells[5] || 'Call Back',
      remarksSubtitle: 'Imported row',
      source: cells[6] || '99 Acres',
      filterSource: 'Marketing',
      subSource: cells[7] || 'Excel Upload',
      status: 'Hot',
      location: cells[9] || 'Vikhroli',
      ageGroup: '26 to 35',
      budget: cells[10] || '71 lacs - 80 lacs',
      configuration: '2 BHK',
      salesManager: 'Priya Nair',
      sourcingManager: 'Rohan Joshi',
      purpose: 'Self Use',
      oc: 'Available',
      loan: 'Eligible',
      notes: 'Imported from Excel/CSV',
    };
  });
}

export function importLeadsFromFile(
  file: File,
  existingCount: number,
  onImported: (imported: PreSalesLeadRecord[]) => void,
  onFeedback: (level: 'success' | 'info', message: string) => void
): void {
  if (!file.name.toLowerCase().endsWith('.csv')) {
    onFeedback('success', `Selected ${file.name} for Excel upload.`);
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const text = typeof reader.result === 'string' ? reader.result : '';
    const imported = parseCsvToLeads(text, existingCount);
    if (imported.length > 0) {
      onImported(imported);
      onFeedback('success', `Imported ${imported.length} leads from ${file.name}.`);
    } else {
      onFeedback('info', `No rows found in ${file.name}.`);
    }
  };
  reader.readAsText(file);
}

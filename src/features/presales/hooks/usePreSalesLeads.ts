import { useMemo, useState, type ChangeEvent } from 'react';
import { toast } from 'sonner';
import {
  COLUMN_MODIFIER_OPTIONS,
  DEFAULT_VISIBLE_LEAD_COLUMNS,
  EMPTY_LEAD_FILTERS,
  INITIAL_PRESALES_LEADS,
} from '@/features/presales/constants/presalesLeads.constants';
import { usePreSalesPreviewActions } from '@/features/presales/hooks/usePreSalesPreviewActions';
import type {
  LeadFilterSectionKey,
  LeadStatusTabId,
  PreSalesLeadColumnId,
  PreSalesLeadFilterState,
  PreSalesLeadRecord,
} from '@/features/presales/types/presalesLeads.types';
import {
  buildLeadsCsv,
  filterPreSalesLeads,
  importLeadsFromFile,
  toPreSalesPreviewLead,
} from '@/features/presales/utils/presalesLeads.utils';
import { downloadCsvFile } from '@/features/presales/utils/presales.utils';

const getLeadPreviewMeta = (lead: PreSalesLeadRecord) => ({
  editId: lead.srNo.replace('#', ''),
  displayName: lead.leadName,
  phone: lead.contactNo,
});

export function usePreSalesLeads() {
  const [leads, setLeads] = useState<PreSalesLeadRecord[]>(INITIAL_PRESALES_LEADS);
  const [activeTab, setActiveTab] = useState<LeadStatusTabId>('all');
  const [headerSearch, setHeaderSearch] = useState('');
  const [tableSearch, setTableSearch] = useState('');
  const [visibleColumns, setVisibleColumns] = useState<PreSalesLeadColumnId[]>(
    DEFAULT_VISIBLE_LEAD_COLUMNS
  );
  const [filters, setFilters] = useState<PreSalesLeadFilterState>(EMPTY_LEAD_FILTERS);

  const filteredLeads = useMemo(
    () => filterPreSalesLeads(leads, activeTab, tableSearch || headerSearch, filters),
    [leads, activeTab, tableSearch, headerSearch, filters]
  );

  const preview = usePreSalesPreviewActions({
    records: leads,
    toPreview: toPreSalesPreviewLead,
    getMeta: getLeadPreviewMeta,
    restoreFromLocationState: true,
  });

  const toggleColumn = (colId: PreSalesLeadColumnId) => {
    setVisibleColumns((prev) =>
      prev.includes(colId) ? prev.filter((id) => id !== colId) : [...prev, colId]
    );
  };

  const changeFilter = (key: LeadFilterSectionKey, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const downloadExcel = () => {
    downloadCsvFile(buildLeadsCsv(filteredLeads), 'presales-leads.csv');
    toast.success(`Downloaded ${filteredLeads.length} lead records.`);
  };

  const uploadFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    importLeadsFromFile(
      file,
      leads.length,
      (imported) => setLeads((prev) => [...imported, ...prev]),
      (level, message) => toast[level](message)
    );
    e.target.value = '';
  };

  return {
    activeTab,
    setActiveTab,
    headerSearch,
    setHeaderSearch,
    tableSearch,
    setTableSearch,
    visibleColumns,
    toggleColumn,
    clearColumns: () => setVisibleColumns([]),
    selectAllColumns: () => setVisibleColumns(COLUMN_MODIFIER_OPTIONS.map((c) => c.id)),
    filters,
    changeFilter,
    resetFilters: () => setFilters(EMPTY_LEAD_FILTERS),
    filteredLeads,
    selectedLead: preview.selectedLead,
    isPreviewOpen: preview.isPreviewOpen,
    previewTab: preview.previewTab,
    openChatView: preview.openChatView,
    closePreview: preview.closePreview,
    downloadExcel,
    uploadFile,
    openLeadOverview: preview.openOverview,
    handleLeadAction: preview.handleAction,
  };
}

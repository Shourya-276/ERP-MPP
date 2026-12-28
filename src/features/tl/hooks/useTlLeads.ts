import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import type { PreviewLead } from '@/features/sales/lead-preview/leadPreviewConfig';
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
import { downloadCsvFile } from '@/features/presales/utils/presales.utils';
import {
  buildLeadsCsv,
  filterPreSalesLeads,
  toPreSalesPreviewLead,
} from '@/features/presales/utils/presalesLeads.utils';
import {
  TL_INITIAL_CANCELLED_LEADS,
  TL_INITIAL_DELETED_LEADS,
  type TlLeadsMainTab,
} from '../constants/tlLeads.constants';

const getLeadMeta = (lead: PreSalesLeadRecord) => ({
  editId: lead.srNo.replace('#', ''),
  displayName: lead.leadName,
  phone: lead.contactNo,
});

export function useTlLeads() {
  const navigate = useNavigate();

  const [mainTab, setMainTab] = useState<TlLeadsMainTab>('basket');
  const [reviewExpanded, setReviewExpanded] = useState(false);
  const [leads, setLeads] = useState<PreSalesLeadRecord[]>(INITIAL_PRESALES_LEADS);
  const [cancelledLeads, setCancelledLeads] = useState<PreSalesLeadRecord[]>(
    TL_INITIAL_CANCELLED_LEADS
  );
  const [deletedLeads, setDeletedLeads] = useState<PreSalesLeadRecord[]>(
    TL_INITIAL_DELETED_LEADS
  );

  const [activeStatusTab, setActiveStatusTab] = useState<LeadStatusTabId>('all');
  const [headerSearch, setHeaderSearch] = useState('');
  const [tableSearch, setTableSearch] = useState('');
  const [visibleColumns, setVisibleColumns] = useState<PreSalesLeadColumnId[]>(
    DEFAULT_VISIBLE_LEAD_COLUMNS
  );
  const [filters, setFilters] = useState<PreSalesLeadFilterState>(EMPTY_LEAD_FILTERS);

  const combinedSearch = tableSearch || headerSearch;

  const filteredBasket = useMemo(
    () => filterPreSalesLeads(leads, activeStatusTab, combinedSearch, filters),
    [leads, activeStatusTab, combinedSearch, filters]
  );

  const filteredCancelled = useMemo(
    () => filterPreSalesLeads(cancelledLeads, 'all', combinedSearch, filters),
    [cancelledLeads, combinedSearch, filters]
  );

  const filteredDeleted = useMemo(
    () => filterPreSalesLeads(deletedLeads, 'all', combinedSearch, filters),
    [deletedLeads, combinedSearch, filters]
  );

  const preview = usePreSalesPreviewActions({
    records: leads,
    toPreview: toPreSalesPreviewLead,
    getMeta: getLeadMeta,
    basePath: '/tl/projects',
  });

  const handleLeadAction = (action: string, lead: PreSalesLeadRecord) => {
    if (action === 'Delete') {
      setLeads((prev) => prev.filter((item) => item.id !== lead.id));
      setDeletedLeads((prev) => [
        { ...lead, remarksTitle: 'Not Interested', remarksSubtitle: 'Moved to Deleted Leads' },
        ...prev,
      ]);
      toast.success(`Moved ${lead.leadName} (${lead.srNo}) to Deleted Leads.`);
      return;
    }
    preview.handleAction(action, lead);
  };

  const restoreDeletedLead = (lead: PreSalesLeadRecord) => {
    setDeletedLeads((prev) => prev.filter((item) => item.id !== lead.id));
    setLeads((prev) => [
      { ...lead, remarksTitle: 'Call Back', remarksSubtitle: 'Restored by Team Leader', status: 'Warm' },
      ...prev,
    ]);
    toast.success(`Restored ${lead.leadName} (${lead.srNo}) to Lead Basket.`);
  };

  const approveCancelledLead = (lead: PreSalesLeadRecord) => {
    setCancelledLeads((prev) => prev.filter((item) => item.id !== lead.id));
    setDeletedLeads((prev) => [lead, ...prev]);
    toast.success(`Approved cancellation for ${lead.leadName} (${lead.srNo}).`);
  };

  const deletePreviewLead = (previewLead: PreviewLead) => {
    const match = leads.find(
      (item) =>
        item.srNo === previewLead.id ||
        item.id === previewLead.id ||
        item.leadName === previewLead.name
    );
    if (match) {
      handleLeadAction('Delete', match);
    } else {
      toast.success(`Moved ${previewLead.name || 'lead'} to Deleted Leads.`);
    }
    preview.closePreview();
  };

  const toggleColumn = (colId: PreSalesLeadColumnId) => {
    setVisibleColumns((prev) =>
      prev.includes(colId) ? prev.filter((id) => id !== colId) : [...prev, colId]
    );
  };

  const changeFilter = (key: LeadFilterSectionKey, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const downloadExcel = (rows: PreSalesLeadRecord[], filename: string) => {
    downloadCsvFile(buildLeadsCsv(rows), filename);
    toast.success(`Downloaded ${rows.length} lead records.`);
  };

  return {
    mainTab,
    setMainTab,
    reviewExpanded,
    setReviewExpanded,
    activeStatusTab,
    setActiveStatusTab,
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
    filteredBasket,
    filteredCancelled,
    filteredDeleted,
    restoreDeletedLead,
    approveCancelledLead,
    downloadExcel,
    addLead: () => navigate('/tl/projects/leads/edit'),
    selectedLead: preview.selectedLead,
    isPreviewOpen: preview.isPreviewOpen,
    previewTab: preview.previewTab,
    openChatView: preview.openChatView,
    closePreview: preview.closePreview,
    openLeadOverview: preview.openOverview,
    handleLeadAction,
    deletePreviewLead,
  };
}

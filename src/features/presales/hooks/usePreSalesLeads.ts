import { useEffect, useMemo, useState, type ChangeEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import type { PreviewLead } from '@/features/sales/lead-preview/leadPreviewConfig';
import {
  COLUMN_MODIFIER_OPTIONS,
  DEFAULT_VISIBLE_LEAD_COLUMNS,
  EMPTY_LEAD_FILTERS,
  INITIAL_PRESALES_LEADS,
} from '@/features/presales/constants/presalesLeads.constants';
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

export function usePreSalesLeads() {
  const navigate = useNavigate();
  const location = useLocation();

  const [leads, setLeads] = useState<PreSalesLeadRecord[]>(INITIAL_PRESALES_LEADS);
  const [activeTab, setActiveTab] = useState<LeadStatusTabId>('all');
  const [headerSearch, setHeaderSearch] = useState('');
  const [tableSearch, setTableSearch] = useState('');
  const [visibleColumns, setVisibleColumns] = useState<PreSalesLeadColumnId[]>(
    DEFAULT_VISIBLE_LEAD_COLUMNS
  );
  const [filters, setFilters] = useState<PreSalesLeadFilterState>(EMPTY_LEAD_FILTERS);
  const [selectedLead, setSelectedLead] = useState<PreviewLead | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewTab, setPreviewTab] = useState('Overview');
  const [openChatView, setOpenChatView] = useState(false);

  const filteredLeads = useMemo(
    () => filterPreSalesLeads(leads, activeTab, tableSearch || headerSearch, filters),
    [leads, activeTab, tableSearch, headerSearch, filters]
  );

  useEffect(() => {
    const state = location.state as { openPreviewId?: string } | null;
    if (!state?.openPreviewId) return;
    const match =
      leads.find((l) => l.srNo.replace('#', '') === state.openPreviewId) ?? leads[0];
    if (match) {
      setSelectedLead(toPreSalesPreviewLead(match));
      setPreviewTab('Overview');
      setOpenChatView(false);
      setIsPreviewOpen(true);
    }
    window.history.replaceState({}, '');
  }, [location.state, leads]);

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

  const openLeadOverview = (lead: PreSalesLeadRecord) => {
    setSelectedLead(toPreSalesPreviewLead(lead));
    setPreviewTab('Overview');
    setOpenChatView(false);
    setIsPreviewOpen(true);
  };

  const handleLeadAction = (action: string, lead: PreSalesLeadRecord) => {
    if (action === 'Edit') {
      navigate(`/presales/leads/edit/${lead.srNo.replace('#', '')}`);
      return;
    }
    setSelectedLead(toPreSalesPreviewLead(lead));
    if (action === 'Call') {
      toast.info(`Calling ${lead.leadName} (${lead.contactNo})`);
      return;
    }
    setPreviewTab(action === 'Notes' || action === 'History' ? action : 'Overview');
    setOpenChatView(action === 'WhatsApp');
    setIsPreviewOpen(true);
  };

  const closePreview = () => {
    setIsPreviewOpen(false);
    setPreviewTab('Overview');
    setOpenChatView(false);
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
    selectedLead,
    isPreviewOpen,
    previewTab,
    openChatView,
    closePreview,
    downloadExcel,
    uploadFile,
    openLeadOverview,
    handleLeadAction,
  };
}

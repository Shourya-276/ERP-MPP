import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import {
  DEFAULT_VISIBLE_SITE_VISIT_COLUMNS,
  EMPTY_SITE_VISIT_FILTERS,
  INITIAL_PRESALES_SITE_VISITS,
  SITE_VISIT_COLUMN_OPTIONS,
} from '@/features/presales/constants/presalesSiteVisit.constants';
import { usePreSalesPreviewActions } from '@/features/presales/hooks/usePreSalesPreviewActions';
import type {
  PreSalesSiteVisitRecord,
  SiteVisitColumnId,
  SiteVisitFilterKey,
  SiteVisitFilterState,
  SiteVisitTabId,
} from '@/features/presales/types/presalesSiteVisit.types';
import { downloadCsvFile } from '@/features/presales/utils/presales.utils';
import {
  buildSiteVisitsCsv,
  filterSiteVisits,
  toSiteVisitPreviewLead,
} from '@/features/presales/utils/presalesSiteVisit.utils';

const getSiteVisitPreviewMeta = (record: PreSalesSiteVisitRecord) => ({
  editId: record.srNo.replace('#', ''),
  displayName: record.leadName,
  phone: record.contactNo,
});

export function usePreSalesSiteVisit() {
  const [activeTab, setActiveTab] = useState<SiteVisitTabId>('all');
  const [headerSearch, setHeaderSearch] = useState('');
  const [tableSearch, setTableSearch] = useState('');
  const [visibleColumns, setVisibleColumns] = useState<SiteVisitColumnId[]>(
    DEFAULT_VISIBLE_SITE_VISIT_COLUMNS
  );
  const [filters, setFilters] = useState<SiteVisitFilterState>(
    EMPTY_SITE_VISIT_FILTERS
  );

  const filteredVisits = useMemo(
    () =>
      filterSiteVisits(
        INITIAL_PRESALES_SITE_VISITS,
        activeTab,
        tableSearch || headerSearch,
        filters
      ),
    [activeTab, tableSearch, headerSearch, filters]
  );

  const preview = usePreSalesPreviewActions({
    records: INITIAL_PRESALES_SITE_VISITS,
    toPreview: toSiteVisitPreviewLead,
    getMeta: getSiteVisitPreviewMeta,
  });

  const toggleColumn = (colId: SiteVisitColumnId) => {
    setVisibleColumns((prev) =>
      prev.includes(colId)
        ? prev.filter((id) => id !== colId)
        : [...prev, colId]
    );
  };

  const toggleFilterOption = (key: SiteVisitFilterKey, option: string) => {
    setFilters((prev) => {
      const current = prev[key];
      const next = current.includes(option)
        ? current.filter((item) => item !== option)
        : [...current, option];
      return { ...prev, [key]: next };
    });
  };

  const downloadExcel = () => {
    downloadCsvFile(buildSiteVisitsCsv(filteredVisits), 'presales-site-visits.csv');
    toast.success(`Downloaded ${filteredVisits.length} site visit records.`);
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
    selectAllColumns: () =>
      setVisibleColumns(SITE_VISIT_COLUMN_OPTIONS.map((c) => c.id)),
    filters,
    toggleFilterOption,
    resetFilters: () => setFilters(EMPTY_SITE_VISIT_FILTERS),
    filteredVisits,
    selectedLead: preview.selectedLead,
    isPreviewOpen: preview.isPreviewOpen,
    previewTab: preview.previewTab,
    openChatView: preview.openChatView,
    closePreview: preview.closePreview,
    openVisitOverview: preview.openOverview,
    handleVisitAction: preview.handleAction,
    downloadExcel,
  };
}

import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import {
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
import type { PreviewLead } from '@/features/sales/lead-preview/leadPreviewConfig';
import {
  TL_DEFAULT_SITE_VISIT_COLUMNS,
  type TlSiteVisitMainTab,
} from '../constants/tlSiteVisit.constants';

const getVisitMeta = (record: PreSalesSiteVisitRecord) => ({
  editId: record.srNo.replace('#', ''),
  displayName: record.leadName,
  phone: record.contactNo,
});

export function useTlSiteVisit() {
  const [mainTab, setMainTab] = useState<TlSiteVisitMainTab>('all-visit');
  const [visits, setVisits] = useState<PreSalesSiteVisitRecord[]>(
    INITIAL_PRESALES_SITE_VISITS
  );
  const [activeStatusTab, setActiveStatusTab] = useState<SiteVisitTabId>('all');
  const [headerSearch, setHeaderSearch] = useState('');
  const [tableSearch, setTableSearch] = useState('');
  const [visibleColumns, setVisibleColumns] = useState<SiteVisitColumnId[]>(
    TL_DEFAULT_SITE_VISIT_COLUMNS
  );
  const [filters, setFilters] = useState<SiteVisitFilterState>(
    EMPTY_SITE_VISIT_FILTERS
  );

  const filteredVisits = useMemo(
    () =>
      filterSiteVisits(
        visits,
        activeStatusTab,
        tableSearch || headerSearch,
        filters
      ),
    [visits, activeStatusTab, tableSearch, headerSearch, filters]
  );

  const activeFilterChips = useMemo(
    () =>
      (Object.entries(filters) as Array<[SiteVisitFilterKey, string[]]>).flatMap(
        ([key, values]) => values.map((value) => ({ key, value }))
      ),
    [filters]
  );

  const preview = usePreSalesPreviewActions({
    records: visits,
    toPreview: toSiteVisitPreviewLead,
    getMeta: getVisitMeta,
    basePath: '/tl/projects',
  });

  const handleVisitAction = (action: string, record: PreSalesSiteVisitRecord) => {
    if (action === 'Delete') {
      setVisits((prev) => prev.filter((item) => item.id !== record.id));
      toast.success(`Deleted site visit for ${record.leadName} (${record.srNo}).`);
      return;
    }
    preview.handleAction(action, record);
  };

  const deletePreviewVisit = (previewLead: PreviewLead) => {
    const match = visits.find(
      (item) =>
        item.srNo === previewLead.id ||
        item.id === previewLead.id ||
        item.leadName === previewLead.name
    );
    if (match) {
      handleVisitAction('Delete', match);
    } else {
      toast.success(`Deleted site visit for ${previewLead.name || 'lead'}.`);
    }
    preview.closePreview();
  };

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
    downloadCsvFile(buildSiteVisitsCsv(filteredVisits), 'tl-site-visits.csv');
    toast.success(`Downloaded ${filteredVisits.length} site visit records.`);
  };

  return {
    mainTab,
    setMainTab,
    activeStatusTab,
    setActiveStatusTab,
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
    activeFilterChips,
    toggleFilterOption,
    resetFilters: () => setFilters(EMPTY_SITE_VISIT_FILTERS),
    filteredVisits,
    selectedLead: preview.selectedLead,
    isPreviewOpen: preview.isPreviewOpen,
    previewTab: preview.previewTab,
    openChatView: preview.openChatView,
    closePreview: preview.closePreview,
    openVisitOverview: preview.openOverview,
    handleVisitAction,
    deletePreviewVisit,
    downloadExcel,
  };
}

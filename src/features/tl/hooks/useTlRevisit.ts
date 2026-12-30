import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { REVISIT_COLUMN_OPTIONS } from '@/features/presales/constants/presalesRevisit.constants';
import { EMPTY_SITE_VISIT_FILTERS } from '@/features/presales/constants/presalesSiteVisit.constants';
import { usePreSalesPreviewActions } from '@/features/presales/hooks/usePreSalesPreviewActions';
import type { RevisitColumnId } from '@/features/presales/types/presalesRevisit.types';
import type {
  SiteVisitFilterKey,
  SiteVisitFilterState,
  SiteVisitTabId,
} from '@/features/presales/types/presalesSiteVisit.types';
import { downloadCsvFile } from '@/features/presales/utils/presales.utils';
import type { CostSheetLead } from '@/features/sales/cost-sheet/costSheetHelpers';
import type { PreviewLead } from '@/features/sales/lead-preview/leadPreviewConfig';
import {
  INITIAL_TL_REVISITS,
  TL_DEFAULT_REVISIT_COLUMNS,
  type TlRevisitMainTab,
  type TlRevisitRecord,
} from '../constants/tlRevisit.constants';
import {
  buildTlRevisitsCsv,
  filterTlRevisits,
  toTlCostSheetLead,
  toTlRevisitPreviewLead,
} from '../utils/tlRevisit.utils';

const getRevisitMeta = (record: TlRevisitRecord) => ({
  editId: record.srNo.replace('#', ''),
  displayName: record.name,
  phone: record.contact,
});

export function useTlRevisit() {
  const [mainTab, setMainTab] = useState<TlRevisitMainTab>('all-revisit');
  const [revisits, setRevisits] = useState<TlRevisitRecord[]>(INITIAL_TL_REVISITS);
  const [activeStatusTab, setActiveStatusTab] = useState<SiteVisitTabId>('all');
  const [headerSearch, setHeaderSearch] = useState('');
  const [tableSearch, setTableSearch] = useState('');
  const [visibleColumns, setVisibleColumns] = useState<RevisitColumnId[]>(
    TL_DEFAULT_REVISIT_COLUMNS
  );
  const [filters, setFilters] = useState<SiteVisitFilterState>(
    EMPTY_SITE_VISIT_FILTERS
  );
  const [costSheetLead, setCostSheetLead] = useState<CostSheetLead | null>(null);
  const [isCostSheetOpen, setIsCostSheetOpen] = useState(false);

  const filteredRevisits = useMemo(
    () =>
      filterTlRevisits(
        revisits,
        activeStatusTab,
        tableSearch || headerSearch,
        filters
      ),
    [revisits, activeStatusTab, tableSearch, headerSearch, filters]
  );

  const activeFilterChips = useMemo(
    () =>
      (Object.entries(filters) as Array<[SiteVisitFilterKey, string[]]>).flatMap(
        ([key, values]) => values.map((value) => ({ key, value }))
      ),
    [filters]
  );

  const preview = usePreSalesPreviewActions({
    records: revisits,
    toPreview: toTlRevisitPreviewLead,
    getMeta: getRevisitMeta,
    basePath: '/tl/projects',
  });

  const handleRevisitAction = (action: string, record: TlRevisitRecord) => {
    if (action === 'Delete') {
      setRevisits((prev) => prev.filter((item) => item.id !== record.id));
      toast.success(`Deleted revisit for ${record.name} (${record.srNo}).`);
      return;
    }
    preview.handleAction(action, record);
  };

  const deletePreviewRevisit = (previewLead: PreviewLead) => {
    const match = revisits.find(
      (item) =>
        item.srNo === previewLead.id ||
        item.id === previewLead.id ||
        item.name === previewLead.name
    );
    if (match) {
      handleRevisitAction('Delete', match);
    } else {
      toast.success(`Deleted revisit for ${previewLead.name || 'lead'}.`);
    }
    preview.closePreview();
  };

  const openCostSheet = (record: TlRevisitRecord) => {
    setCostSheetLead(toTlCostSheetLead(record));
    setIsCostSheetOpen(true);
  };

  const downloadCostSheetSummary = (record: TlRevisitRecord) => {
    downloadCsvFile(buildTlRevisitsCsv([record]), `cost-sheet-${record.srNo.replace('#', '')}.csv`);
    toast.success(`Downloaded cost sheet summary for ${record.name}.`);
  };

  const toggleColumn = (colId: RevisitColumnId) => {
    setVisibleColumns((prev) =>
      prev.includes(colId) ? prev.filter((id) => id !== colId) : [...prev, colId]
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
    downloadCsvFile(buildTlRevisitsCsv(filteredRevisits), 'tl-revisits.csv');
    toast.success(`Downloaded ${filteredRevisits.length} revisit records.`);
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
      setVisibleColumns(REVISIT_COLUMN_OPTIONS.map((c) => c.id)),
    filters,
    activeFilterChips,
    toggleFilterOption,
    resetFilters: () => setFilters(EMPTY_SITE_VISIT_FILTERS),
    filteredRevisits,
    costSheetLead,
    isCostSheetOpen,
    closeCostSheet: () => setIsCostSheetOpen(false),
    openCostSheet,
    downloadCostSheetSummary,
    selectedLead: preview.selectedLead,
    isPreviewOpen: preview.isPreviewOpen,
    previewTab: preview.previewTab,
    openChatView: preview.openChatView,
    closePreview: preview.closePreview,
    openRevisitOverview: preview.openOverview,
    handleRevisitAction,
    deletePreviewRevisit,
    downloadExcel,
  };
}

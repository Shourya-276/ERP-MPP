import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { EMPTY_SITE_VISIT_FILTERS } from '@/features/presales/constants/presalesSiteVisit.constants';
import { usePreSalesPreviewActions } from '@/features/presales/hooks/usePreSalesPreviewActions';
import type {
  SiteVisitFilterKey,
  SiteVisitFilterState,
} from '@/features/presales/types/presalesSiteVisit.types';
import { downloadCsvFile } from '@/features/presales/utils/presales.utils';
import type { PreviewLead } from '@/features/sales/lead-preview/leadPreviewConfig';
import {
  CANCELLATION_COLUMN_OPTIONS,
  INITIAL_TL_CANCELLATIONS,
  filterTlCancellations,
  type CancellationColumnId,
  type TlCancellationRecord,
} from '../constants/tlCancellation.constants';

const toCancellationPreviewLead = (record: TlCancellationRecord): PreviewLead => ({
  id: record.id.replace('CAN-', '#'),
  name: `${record.customerName} (${record.unitNo})`,
  phone: record.contactNo,
  location: record.location,
  source: record.cancellationSource,
  status: 'Cancelled',
  budget: `₹${record.agreementValue}`,
  configuration: record.configuration,
  assignedTo: record.executive,
  notes: record.reason,
});

export function useTlCancellation() {
  const [headerSearch, setHeaderSearch] = useState('');
  const [tableSearch, setTableSearch] = useState('');
  const [visibleColumns, setVisibleColumns] = useState<CancellationColumnId[]>([
    'srNo',
  ]);
  const [filters, setFilters] = useState<SiteVisitFilterState>(
    EMPTY_SITE_VISIT_FILTERS
  );

  const filteredRecords = useMemo(
    () =>
      filterTlCancellations(
        INITIAL_TL_CANCELLATIONS,
        tableSearch || headerSearch,
        filters
      ),
    [tableSearch, headerSearch, filters]
  );

  const activeFilterChips = useMemo(
    () =>
      (Object.entries(filters) as Array<[SiteVisitFilterKey, string[]]>).flatMap(
        ([key, values]) => values.map((value) => ({ key, value }))
      ),
    [filters]
  );

  const preview = usePreSalesPreviewActions({
    records: INITIAL_TL_CANCELLATIONS,
    toPreview: toCancellationPreviewLead,
    getMeta: (r) => ({
      editId: r.id,
      displayName: r.customerName,
      phone: r.contactNo,
    }),
    basePath: '/tl/projects',
  });

  const toggleColumn = (colId: CancellationColumnId) => {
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
    const csv = [
      'Sr No,Customer Name,Contact No,Wing,Floor,Unit No,Agreement Value,All Inclusive,Reason for Cancellation,Cancellation Source',
      ...filteredRecords.map(
        (r) =>
          `${r.srNo},"${r.customerName}",${r.maskedContact},${r.wing},${r.floor},${r.unitNo},"${r.agreementValue}","${r.allInclusive}","${r.reason}","${r.cancellationSource}"`
      ),
    ].join('\n');
    downloadCsvFile(csv, 'tl-cancelled-leads.csv');
    toast.success(`Downloaded ${filteredRecords.length} cancelled lead records.`);
  };

  return {
    headerSearch,
    setHeaderSearch,
    tableSearch,
    setTableSearch,
    visibleColumns,
    toggleColumn,
    clearColumns: () => setVisibleColumns([]),
    selectAllColumns: () =>
      setVisibleColumns(CANCELLATION_COLUMN_OPTIONS.map((c) => c.id)),
    filters,
    activeFilterChips,
    toggleFilterOption,
    resetFilters: () => setFilters(EMPTY_SITE_VISIT_FILTERS),
    filteredRecords,
    selectedLead: preview.selectedLead,
    isPreviewOpen: preview.isPreviewOpen,
    previewTab: preview.previewTab,
    openChatView: preview.openChatView,
    closePreview: preview.closePreview,
    openOverview: preview.openOverview,
    downloadExcel,
  };
}

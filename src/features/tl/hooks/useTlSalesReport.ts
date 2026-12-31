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
  INITIAL_SALES_REPORT_UNITS,
  INITIAL_TL_SALES_REPORT_ROWS,
  SALES_REPORT_COLUMN_OPTIONS,
  filterSalesReportRows,
  type SalesReportColumnId,
  type SalesReportUnitCell,
  type SalesReportUnitStatus,
  type SalesReportViewMode,
  type TlSalesReportRecord,
} from '../constants/tlSalesReport.constants';

type PreviewableReportItem =
  | { kind: 'row'; data: TlSalesReportRecord }
  | { kind: 'unit'; data: SalesReportUnitCell };

const toPreviewLead = (item: PreviewableReportItem): PreviewLead =>
  item.kind === 'row'
    ? {
        id: item.data.unit,
        name: item.data.firstApplicant,
        phone: item.data.contactNo,
        location: item.data.location,
        source: item.data.source,
        status: item.data.status,
        budget: `₹${item.data.total}`,
        configuration: item.data.type,
        assignedTo: item.data.executive,
        notes: item.data.remark,
      }
    : {
        id: item.data.unitNo,
        name: item.data.ownerName ?? item.data.unitNo,
        phone: '9820112413',
        location: item.data.location,
        source: item.data.source,
        status: item.data.status,
        configuration: '3 BHK',
      };

const getItemMeta = (item: PreviewableReportItem) => ({
  editId: item.kind === 'row' ? item.data.unit : item.data.unitNo,
  displayName: item.kind === 'row' ? item.data.firstApplicant : item.data.ownerName ?? item.data.unitNo,
  phone: '9820112413',
});

export function useTlSalesReport() {
  const [viewMode, setViewMode] = useState<SalesReportViewMode>('table');
  const [headerSearch, setHeaderSearch] = useState('');
  const [tableSearch, setTableSearch] = useState('');
  const [visibleColumns, setVisibleColumns] = useState<SalesReportColumnId[]>(['srNo']);
  const [filters, setFilters] = useState<SiteVisitFilterState>(EMPTY_SITE_VISIT_FILTERS);
  const [unitStatusFilter, setUnitStatusFilter] = useState<SalesReportUnitStatus | null>(null);

  const searchTerm = tableSearch || headerSearch;

  const filteredRows = useMemo(
    () => filterSalesReportRows(INITIAL_TL_SALES_REPORT_ROWS, searchTerm, filters),
    [searchTerm, filters]
  );

  const filteredUnits = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return INITIAL_SALES_REPORT_UNITS.filter((cell) => {
      if (unitStatusFilter && cell.status !== unitStatusFilter) return false;
      if (filters.location.length > 0 && !filters.location.includes(cell.location)) return false;
      if (filters.source.length > 0 && !filters.source.includes(cell.source)) return false;
      if (!q) return true;
      return (
        cell.unitNo.toLowerCase().includes(q) ||
        (cell.ownerName ?? '').toLowerCase().includes(q)
      );
    });
  }, [searchTerm, unitStatusFilter, filters]);

  const activeFilterChips = useMemo(
    () =>
      (Object.entries(filters) as Array<[SiteVisitFilterKey, string[]]>).flatMap(
        ([key, values]) => values.map((value) => ({ key, value }))
      ),
    [filters]
  );

  const previewItems: PreviewableReportItem[] = useMemo(
    () => [
      ...INITIAL_TL_SALES_REPORT_ROWS.map((data) => ({ kind: 'row' as const, data })),
      ...INITIAL_SALES_REPORT_UNITS.map((data) => ({ kind: 'unit' as const, data })),
    ],
    []
  );

  const preview = usePreSalesPreviewActions({
    records: previewItems,
    toPreview: toPreviewLead,
    getMeta: getItemMeta,
    basePath: '/tl/projects',
  });

  const toggleColumn = (colId: SalesReportColumnId) => {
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
      'Sr No,Unit,Status,Source,Floor,Area Feet,Area Mtr,Type,RR Year,RR Rate,RR Factor,Market Value,Car Park Value,Total',
      ...filteredRows.map(
        (r) =>
          `${r.srNo},${r.unit},${r.status},${r.source},${r.floor},${r.areaFeet},${r.areaMtr},${r.type},${r.rrYear},"${r.rrRate}",${r.rrFactor},"${r.marketValue}","${r.carParkValue}","${r.total}"`
      ),
    ].join('\n');
    downloadCsvFile(csv, 'tl-sales-report.csv');
    toast.success(`Downloaded ${filteredRows.length} sales report records.`);
  };

  return {
    viewMode,
    toggleViewMode: () => setViewMode((prev) => (prev === 'table' ? 'unit' : 'table')),
    headerSearch,
    setHeaderSearch,
    tableSearch,
    setTableSearch,
    visibleColumns,
    toggleColumn,
    clearColumns: () => setVisibleColumns([]),
    selectAllColumns: () => setVisibleColumns(SALES_REPORT_COLUMN_OPTIONS.map((c) => c.id)),
    filters,
    activeFilterChips,
    toggleFilterOption,
    resetFilters: () => setFilters(EMPTY_SITE_VISIT_FILTERS),
    unitStatusFilter,
    setUnitStatusFilter,
    filteredRows,
    filteredUnits,
    selectedLead: preview.selectedLead,
    isPreviewOpen: preview.isPreviewOpen,
    previewTab: preview.previewTab,
    openChatView: preview.openChatView,
    closePreview: preview.closePreview,
    openRowOverview: (data: TlSalesReportRecord) => preview.openOverview({ kind: 'row', data }),
    openUnitOverview: (data: SalesReportUnitCell) => preview.openOverview({ kind: 'unit', data }),
    downloadExcel,
  };
}

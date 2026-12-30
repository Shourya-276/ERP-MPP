import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { usePreSalesPreviewActions } from '@/features/presales/hooks/usePreSalesPreviewActions';
import { downloadCsvFile } from '@/features/presales/utils/presales.utils';
import type { PreviewLead } from '@/features/sales/lead-preview/leadPreviewConfig';
import {
  DEFAULT_MARKET_VALUE_COLUMNS,
  EMPTY_MARKET_VALUE_FILTERS,
  INITIAL_TL_MARKET_VALUES,
  MARKET_VALUE_COLUMN_OPTIONS,
  type MarketValueColumnId,
  type MarketValueFilterKey,
  type MarketValueFilterState,
  type TlMarketValueRecord,
} from '../constants/tlMarketValue.constants';

const toMarketPreviewLead = (record: TlMarketValueRecord): PreviewLead => ({
  id: record.unit,
  name: record.name,
  phone: record.contactNo,
  location: record.location,
  source: record.bookedInSoHo,
  subSource: record.wing,
  status: record.status,
  budget: `₹${record.total}`,
  configuration: record.type,
  notes: record.remark,
});

const getMarketMeta = (record: TlMarketValueRecord) => ({
  editId: record.id,
  displayName: `${record.name} (${record.unit})`,
  phone: record.contactNo,
});

export function useTlMarketValue() {
  const [headerSearch, setHeaderSearch] = useState('');
  const [tableSearch, setTableSearch] = useState('');
  const [visibleColumns, setVisibleColumns] = useState<MarketValueColumnId[]>(
    DEFAULT_MARKET_VALUE_COLUMNS
  );
  const [filters, setFilters] = useState<MarketValueFilterState>(
    EMPTY_MARKET_VALUE_FILTERS
  );

  const filteredRecords = useMemo(() => {
    const q = (tableSearch || headerSearch).trim().toLowerCase();
    return INITIAL_TL_MARKET_VALUES.filter((row) => {
      if (filters.status.length > 0 && !filters.status.includes(row.status)) return false;
      if (filters.type.length > 0 && !filters.type.includes(row.type)) return false;
      if (filters.wing.length > 0 && !filters.wing.includes(row.wing)) return false;
      if (filters.location.length > 0 && !filters.location.includes(row.location)) return false;
      if (!q) return true;
      return (
        row.unit.toLowerCase().includes(q) ||
        row.name.toLowerCase().includes(q) ||
        row.id.toLowerCase().includes(q) ||
        row.type.toLowerCase().includes(q) ||
        row.status.toLowerCase().includes(q)
      );
    });
  }, [tableSearch, headerSearch, filters]);

  const activeFilterChips = useMemo(
    () =>
      (Object.entries(filters) as Array<[MarketValueFilterKey, string[]]>).flatMap(
        ([key, values]) => values.map((value) => ({ key, value }))
      ),
    [filters]
  );

  const preview = usePreSalesPreviewActions({
    records: INITIAL_TL_MARKET_VALUES,
    toPreview: toMarketPreviewLead,
    getMeta: getMarketMeta,
    basePath: '/tl/projects',
  });

  const toggleColumn = (colId: MarketValueColumnId) => {
    setVisibleColumns((prev) =>
      prev.includes(colId) ? prev.filter((id) => id !== colId) : [...prev, colId]
    );
  };

  const toggleFilterOption = (key: MarketValueFilterKey, option: string) => {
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
      'Sr No,Unit,Status,Floor,Area Feet,Area Mtr,Type,RR Year,RR Rate,RR Factor,Market Value,Car Park Value,Total',
      ...filteredRecords.map(
        (r) =>
          `${r.srNo},${r.unit},${r.status},${r.floor},${r.areaFeet},${r.areaMtr},${r.type},${r.rrYear},"${r.rrRate}",${r.rrFactor},"${r.marketValue}","${r.carParkValue}","${r.total}"`
      ),
    ].join('\n');
    downloadCsvFile(csv, 'tl-market-value.csv');
    toast.success(`Downloaded ${filteredRecords.length} market value records.`);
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
      setVisibleColumns(MARKET_VALUE_COLUMN_OPTIONS.map((c) => c.id)),
    filters,
    activeFilterChips,
    toggleFilterOption,
    resetFilters: () => setFilters(EMPTY_MARKET_VALUE_FILTERS),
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

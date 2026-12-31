import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { usePreSalesPreviewActions } from '@/features/presales/hooks/usePreSalesPreviewActions';
import { downloadCsvFile } from '@/features/presales/utils/presales.utils';
import type { PreviewLead } from '@/features/sales/lead-preview/leadPreviewConfig';
import {
  EMPTY_PAYMENT_FILTERS,
  INITIAL_TL_PAYMENTS,
  PAYMENT_COLUMN_OPTIONS,
  filterTlPayments,
  type PaymentColumnId,
  type PaymentFilterState,
  type TlPaymentRecord,
} from '../constants/tlPayment.constants';

const toPaymentPreviewLead = (record: TlPaymentRecord): PreviewLead => ({
  id: record.id.replace('PAY-', '#'),
  name: `${record.customerName} (${record.unitNo})`,
  phone: record.contactNo,
  location: record.location,
  source: record.source,
  subSource: record.projectName,
  status: record.receivedPct === '100%' ? 'Collected' : 'Pending',
  budget: `₹${record.decidedAmount}`,
  configuration: '2 BHK',
  salesManager: record.smName,
  notes: record.remarks,
});

const getPaymentMeta = (record: TlPaymentRecord) => ({
  editId: record.id.replace('PAY-', ''),
  displayName: `${record.customerName} (${record.unitNo})`,
  phone: record.contactNo,
});

export function useTlPayment() {
  const navigate = useNavigate();
  const [isReviewMode, setIsReviewMode] = useState(false);
  const [headerSearch, setHeaderSearch] = useState('');
  const [tableSearch, setTableSearch] = useState('');
  const [visibleColumns, setVisibleColumns] = useState<PaymentColumnId[]>([
    'srNo',
    'customerName',
    'flatNo',
  ]);
  const [filters, setFilters] = useState<PaymentFilterState>(EMPTY_PAYMENT_FILTERS);

  const filteredRecords = useMemo(
    () => filterTlPayments(INITIAL_TL_PAYMENTS, isReviewMode, tableSearch || headerSearch, filters),
    [isReviewMode, tableSearch, headerSearch, filters]
  );

  const activeFilterChips = useMemo(() => {
    const chips: Array<{ key: keyof PaymentFilterState; label: string }> = [];
    if (filters.location) chips.push({ key: 'location', label: filters.location });
    if (filters.age) chips.push({ key: 'age', label: filters.age });
    if (filters.source) chips.push({ key: 'source', label: filters.source });
    if (filters.budget) chips.push({ key: 'budget', label: filters.budget });
    if (filters.dateRange) {
      chips.push({
        key: 'dateRange',
        label:
          filters.dateRange === 'Custom Range'
            ? `${filters.customFrom} Sep - ${filters.customTo} Sep 2025`
            : filters.dateRange,
      });
    }
    if (filters.projectName && filters.projectName !== 'All Projects') {
      chips.push({ key: 'projectName', label: filters.projectName });
    }
    return chips;
  }, [filters]);

  const preview = usePreSalesPreviewActions({
    records: INITIAL_TL_PAYMENTS,
    toPreview: toPaymentPreviewLead,
    getMeta: getPaymentMeta,
    basePath: '/tl/projects',
  });

  const openPaymentDetail = (record: TlPaymentRecord, mode: 'view' | 'update') => {
    const rawId = record.id.replace('PAY-', '');
    navigate(`/tl/projects/leads/${rawId}/payment`, {
      state: { sourceContext: 'payment', mode },
    });
  };

  const toggleColumn = (colId: PaymentColumnId) => {
    setVisibleColumns((prev) =>
      prev.includes(colId) ? prev.filter((id) => id !== colId) : [...prev, colId]
    );
  };

  const setFilterValue = (
    key: keyof PaymentFilterState,
    val: string | number
  ) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key] === val && key !== 'projectName' && key !== 'customFrom' && key !== 'customTo' ? '' : val,
    }));
  };

  const clearChip = (key: keyof PaymentFilterState) => {
    setFilters((prev) => ({
      ...prev,
      [key]: key === 'projectName' ? 'All Projects' : '',
    }));
  };

  const downloadExcel = () => {
    const csv = [
      'Sr No,Customer Name,Unit No,Remarks,Loan Provider,Own Contribution,Bank Loan,Receivable,Received',
      ...filteredRecords.map(
        (r) =>
          `${r.srNo},"${r.customerName}",${r.unitNo},"${r.remarks}",${r.loanProvider},"${r.ownContribution}","${r.bankLoan}",${r.receivablePct},${r.receivedPct}`
      ),
    ].join('\n');
    downloadCsvFile(csv, isReviewMode ? 'tl-pending-payments.csv' : 'tl-payment-report.csv');
    toast.success(`Downloaded ${filteredRecords.length} payment records.`);
  };

  return {
    isReviewMode,
    toggleReviewMode: () => setIsReviewMode((prev) => !prev),
    pendingCount: INITIAL_TL_PAYMENTS.filter((p) => p.isPendingHold).length,
    headerSearch,
    setHeaderSearch,
    tableSearch,
    setTableSearch,
    visibleColumns,
    toggleColumn,
    clearColumns: () => setVisibleColumns([]),
    selectAllColumns: () => setVisibleColumns(PAYMENT_COLUMN_OPTIONS.map((c) => c.id)),
    filters,
    activeFilterChips,
    setFilterValue,
    clearChip,
    resetFilters: () => setFilters(EMPTY_PAYMENT_FILTERS),
    filteredRecords,
    selectedLead: preview.selectedLead,
    isPreviewOpen: preview.isPreviewOpen,
    previewTab: preview.previewTab,
    openChatView: preview.openChatView,
    closePreview: preview.closePreview,
    openOverview: preview.openOverview,
    openPaymentDetail,
    downloadExcel,
  };
}

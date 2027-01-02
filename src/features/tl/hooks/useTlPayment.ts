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
import { INITIAL_CUSTOMER_COMMENTS } from '../constants/tlInventory.constants';
import {
  INITIAL_TL_PAYMENTS,
  PAYMENT_COLUMN_OPTIONS,
  filterTlPayments,
  type PaymentColumnId,
  type TlPaymentRecord,
} from '../constants/tlPayment.constants';
import type { CustomerCommentRow, InventoryUnitCell } from '../types/tlInventory.types';

const toPaymentPreviewLead = (record: TlPaymentRecord): PreviewLead => ({
  id: record.id.replace('PAY-', '#'),
  name: `${record.customerName} (${record.unitNo})`,
  phone: record.mobileNo,
  location: record.location,
  source: record.source,
  status: record.status,
  budget: `₹${record.avgValue}`,
  configuration: '2 BHK',
  salesManager: record.smName,
  notes: record.remarks,
});

const toModalUnit = (record: TlPaymentRecord): InventoryUnitCell => ({
  id: record.id,
  wing: 'Wing A',
  floor: 21,
  unitNo: record.unitNo,
  bhk: '2 Bhk',
  areaSqFt: 619,
  status: 'Sold',
  ownerName: record.customerName,
  mobile: record.mobileNo,
});

export function useTlPayment() {
  const [payments, setPayments] = useState<TlPaymentRecord[]>(INITIAL_TL_PAYMENTS);
  const [isReviewMode, setIsReviewMode] = useState(false);
  const [headerSearch, setHeaderSearch] = useState('');
  const [tableSearch, setTableSearch] = useState('');
  const [visibleColumns, setVisibleColumns] = useState<PaymentColumnId[]>([
    'srNo',
    'customerName',
    'flatNo',
    'bookingDate',
    'bank',
  ]);
  const [filters, setFilters] = useState<SiteVisitFilterState>(EMPTY_SITE_VISIT_FILTERS);
  const [selectedDay, setSelectedDay] = useState<number>(9);
  const [commentsUnit, setCommentsUnit] = useState<InventoryUnitCell | null>(null);
  const [historyUnit, setHistoryUnit] = useState<InventoryUnitCell | null>(null);
  const [comments, setComments] = useState<CustomerCommentRow[]>(INITIAL_CUSTOMER_COMMENTS);

  const filteredRecords = useMemo(
    () => filterTlPayments(payments, isReviewMode, tableSearch || headerSearch, filters),
    [payments, isReviewMode, tableSearch, headerSearch, filters]
  );

  const activeFilterChips = useMemo(
    () =>
      (Object.entries(filters) as Array<[SiteVisitFilterKey, string[]]>).flatMap(
        ([key, values]) => values.map((value) => ({ key, value }))
      ),
    [filters]
  );

  const preview = usePreSalesPreviewActions({
    records: payments,
    toPreview: toPaymentPreviewLead,
    getMeta: (r) => ({ editId: r.id, displayName: r.customerName, phone: r.mobileNo }),
    basePath: '/tl/projects',
  });

  const handleRowAction = (
    action: 'comments' | 'history' | 'whatsapp' | 'delete',
    record: TlPaymentRecord
  ) => {
    if (action === 'comments') {
      setCommentsUnit(toModalUnit(record));
      return;
    }
    if (action === 'history') {
      setHistoryUnit(toModalUnit(record));
      return;
    }
    if (action === 'whatsapp') {
      preview.handleAction('WhatsApp', record);
      return;
    }
    setPayments((prev) => prev.filter((item) => item.id !== record.id));
    toast.success(`Removed payment record for ${record.customerName} (${record.unitNo}).`);
  };

  const addComment = (comment: string, setReminder: boolean, date: string, time: string) => {
    if (!comment.trim()) return;
    setComments((prev) => [
      ...prev,
      {
        id: `CM-${Date.now()}`,
        comment: comment.trim(),
        status: 'Client',
        addedBy: 'Sara TL',
        addedDate: '02-01-2027 11:00',
        reminder: setReminder ? `${date} ${time}` : 'No',
        editable: true,
      },
    ]);
    toast.success('Comment added.');
  };

  const toggleColumn = (colId: PaymentColumnId) => {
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
      'Sr No,Customer Name,Unit No,Loan Flag,Mobile No,PSF,Avg Value,Total Receipts,Rcvd %,Rcvd Amt,Rcvbl %,Rcvbl Amt,Car Parking,Booking Date,Bank,Status,Ledger',
      ...filteredRecords.map(
        (r) =>
          `${r.srNo},"${r.customerName}",${r.unitNo},${r.loanFlag},${r.maskedMobile},"${r.psf}","${r.avgValue}","${r.totalReceipts}",${r.rcvdPct},"${r.rcvdAmount}",${r.rcvblPct},"${r.rcvblAmount}",${r.carParking},${r.bookingDate},${r.bank},${r.status},${r.ledger}`
      ),
    ].join('\n');
    downloadCsvFile(csv, isReviewMode ? 'tl-pending-payments.csv' : 'tl-payment-report.csv');
    toast.success(`Downloaded ${filteredRecords.length} payment records.`);
  };

  return {
    isReviewMode,
    toggleReviewMode: () => setIsReviewMode((prev) => !prev),
    pendingCount: payments.filter((p) => p.isPendingHold).length,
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
    toggleFilterOption,
    resetFilters: () => setFilters(EMPTY_SITE_VISIT_FILTERS),
    selectedDay,
    setSelectedDay,
    filteredRecords,
    selectedLead: preview.selectedLead,
    isPreviewOpen: preview.isPreviewOpen,
    previewTab: preview.previewTab,
    openChatView: preview.openChatView,
    closePreview: preview.closePreview,
    openOverview: preview.openOverview,
    handleRowAction,
    commentsUnit,
    closeComments: () => setCommentsUnit(null),
    comments,
    addComment,
    deleteComment: (id: string) => setComments((prev) => prev.filter((c) => c.id !== id)),
    historyUnit,
    closeHistory: () => setHistoryUnit(null),
    downloadExcel,
  };
}

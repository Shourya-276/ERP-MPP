import { History, MessageCircle, MessageSquareText, Trash2 } from 'lucide-react';
import type {
  PaymentColumnId,
  TlPaymentRecord,
} from '../../constants/tlPayment.constants';

interface TlPaymentTableProps {
  records: TlPaymentRecord[];
  isReviewMode: boolean;
  visibleColumns: PaymentColumnId[];
  onRowClick?: (record: TlPaymentRecord) => void;
  onAction: (
    action: 'comments' | 'history' | 'whatsapp' | 'delete',
    record: TlPaymentRecord
  ) => void;
}

const OPTIONAL_COLS: Array<{
  id: PaymentColumnId;
  header: string;
  render: (r: TlPaymentRecord) => string;
}> = [
  { id: 'wing', header: 'Wing', render: (r) => r.wing },
  { id: 'paymentMethod', header: 'Payment Method', render: (r) => r.paymentMethod },
  { id: 'receiptNo', header: 'Receipt No.', render: (r) => r.receiptNo },
  { id: 'smName', header: 'SM Name', render: (r) => r.smName },
];

const TlPaymentTable = ({
  records,
  isReviewMode,
  visibleColumns,
  onRowClick,
  onAction,
}: TlPaymentTableProps) => {
  const showSr = visibleColumns.includes('srNo');
  const showCustomer = visibleColumns.includes('customerName');
  const showUnit = visibleColumns.includes('flatNo');
  const showBookingDate = visibleColumns.includes('bookingDate');
  const showBank = visibleColumns.includes('bank');
  const activeExtras = OPTIONAL_COLS.filter((c) => visibleColumns.includes(c.id));

  return (
    <div className="hidden md:block mt-2 overflow-x-auto pb-2">
      <table className="w-full min-w-[1460px] border-collapse text-left">
        <thead>
          <tr className="bg-[#FDF8FC] border-y border-gray-100">
            {showSr && <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap">Sr. no</th>}
            {showCustomer && <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap">Customer Name</th>}
            {showUnit && <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap">Unit No</th>}
            {isReviewMode && <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap">Remarks</th>}
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Loan Flag</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Mobile No</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">PSF</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Avg Value</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Total Receipts</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Rcvd(%)</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Rcvd(₹)</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Rcvbl(%)</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Rcvbl(₹)</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Car Parking</th>
            {showBookingDate && <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Booking Date</th>}
            {showBank && <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Bank</th>}
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Status</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Ledger</th>
            {activeExtras.map((c) => (
              <th key={c.id} className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap">
                {c.header}
              </th>
            ))}
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Action</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100 text-sm">
          {records.length === 0 ? (
            <tr>
              <td colSpan={19 + activeExtras.length} className="py-10 text-center text-gray-400">
                No payment records match the selected filters.
              </td>
            </tr>
          ) : (
            records.map((row) => (
              <tr
                key={row.id}
                onClick={() => onRowClick?.(row)}
                className="hover:bg-[#FAF7FD]/60 transition-colors cursor-pointer"
              >
                {showSr && <td className="py-3.5 px-3 text-gray-700 font-medium">{row.srNo}</td>}
                {showCustomer && <td className="py-3.5 px-3 text-[#1E142D] font-semibold whitespace-nowrap">{row.customerName}</td>}
                {showUnit && <td className="py-3.5 px-3 text-gray-700 font-medium whitespace-nowrap">{row.unitNo}</td>}
                {isReviewMode && <td className="py-3.5 px-3 text-gray-700 whitespace-nowrap">{row.remarks}</td>}
                <td className="py-3.5 px-3 text-center text-gray-700">{row.loanFlag}</td>
                <td className="py-3.5 px-3 text-center text-gray-700 whitespace-nowrap">{row.maskedMobile}</td>
                <td className="py-3.5 px-3 text-center text-gray-700">{row.psf}</td>
                <td className="py-3.5 px-3 text-center text-gray-700 font-medium whitespace-nowrap">{row.avgValue}</td>
                <td className="py-3.5 px-3 text-center text-gray-700 font-medium whitespace-nowrap">{row.totalReceipts}</td>
                <td className="py-3.5 px-3 text-center">
                  <span className="inline-flex items-center justify-center min-w-[46px] px-2.5 py-1 rounded-md bg-[#4A1D59] text-white text-xs font-bold">
                    {row.rcvdPct}
                  </span>
                </td>
                <td className="py-3.5 px-3 text-center text-gray-700 font-medium whitespace-nowrap">{row.rcvdAmount}</td>
                <td className="py-3.5 px-3 text-center">
                  <span className="inline-flex items-center justify-center min-w-[46px] px-2.5 py-1 rounded-md bg-[#FF6B3D] text-white text-xs font-bold">
                    {row.rcvblPct}
                  </span>
                </td>
                <td className="py-3.5 px-3 text-center text-gray-700 font-medium whitespace-nowrap">{row.rcvblAmount}</td>
                <td className="py-3.5 px-3 text-center text-gray-600">{row.carParking}</td>
                {showBookingDate && <td className="py-3.5 px-3 text-center text-gray-600 whitespace-nowrap">{row.bookingDate}</td>}
                {showBank && <td className="py-3.5 px-3 text-center text-gray-600">{row.bank}</td>}
                <td className="py-3.5 px-3 text-center">
                  <span className="inline-flex items-center justify-center px-3 py-1 rounded-md bg-[#6EE7B7] text-[#065F46] text-xs font-bold">
                    {row.status}
                  </span>
                </td>
                <td className="py-3.5 px-3 text-center text-gray-600">{row.ledger}</td>
                {activeExtras.map((c) => (
                  <td key={c.id} className="py-3.5 px-3 text-gray-600 whitespace-nowrap">
                    {c.render(row)}
                  </td>
                ))}
                <td className="py-3.5 px-3 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-center gap-2">
                    <button
                      type="button"
                      aria-label={`Comments for ${row.customerName}`}
                      onClick={() => onAction('comments', row)}
                      className="p-1 text-[#60337C] hover:text-[#4A1D59]"
                    >
                      <MessageSquareText className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Payment history for ${row.customerName}`}
                      onClick={() => onAction('history', row)}
                      className="p-1 text-[#2563EB] hover:text-[#1D4ED8]"
                    >
                      <History className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={`WhatsApp ${row.customerName}`}
                      onClick={() => onAction('whatsapp', row)}
                      className="p-1 text-emerald-500 hover:text-emerald-600"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete payment for ${row.customerName}`}
                      onClick={() => onAction('delete', row)}
                      className="p-1 text-red-500 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TlPaymentTable;

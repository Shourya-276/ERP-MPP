import { Eye } from 'lucide-react';
import type {
  PaymentColumnId,
  TlPaymentRecord,
} from '../../constants/tlPayment.constants';

interface TlPaymentTableProps {
  records: TlPaymentRecord[];
  isReviewMode: boolean;
  visibleColumns: PaymentColumnId[];
  onRowClick?: (record: TlPaymentRecord) => void;
  onAction: (record: TlPaymentRecord, mode: 'view' | 'update') => void;
}

const EXTRA_COLS: Array<{
  id: PaymentColumnId;
  header: string;
  render: (r: TlPaymentRecord) => string;
}> = [
  { id: 'bookingDate', header: 'Booking Date', render: (r) => r.bookingDate },
  { id: 'wing', header: 'Wing', render: (r) => r.wing },
  { id: 'decidedAmount', header: 'Decided Amount', render: (r) => r.decidedAmount },
  { id: 'amountReceived', header: 'Amount Received', render: (r) => r.amountReceived },
  { id: 'paymentMethod', header: 'Payment Method', render: (r) => r.paymentMethod },
  { id: 'bank', header: 'Bank', render: (r) => r.bank },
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
  const activeExtras = EXTRA_COLS.filter((c) => visibleColumns.includes(c.id));

  return (
    <div className="hidden md:block mt-2 overflow-x-auto pb-2">
      <table className="w-full min-w-[1060px] border-collapse text-left">
        <thead>
          <tr className="bg-[#FDF8FC] border-y border-gray-100">
            {showSr && <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap">Sr. no</th>}
            {showCustomer && <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap">Customer Name</th>}
            {showUnit && <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap">Unit No</th>}
            {isReviewMode && <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap">Remarks</th>}
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Loan Provider</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Own Contribution</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Bank Loan</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Receivable</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Received</th>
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
              <td colSpan={10 + activeExtras.length} className="py-10 text-center text-gray-400">
                No payment entries match the selected filters.
              </td>
            </tr>
          ) : (
            records.map((row) => {
              const isCompleted = row.receivedPct === '100%' && !isReviewMode;
              return (
                <tr
                  key={row.id}
                  onClick={() => onRowClick?.(row)}
                  className="hover:bg-[#FAF7FD]/60 transition-colors cursor-pointer"
                >
                  {showSr && <td className="py-3.5 px-3 text-gray-700 font-medium">{row.srNo}</td>}
                  {showCustomer && <td className="py-3.5 px-3 text-[#1E142D] font-semibold whitespace-nowrap">{row.customerName}</td>}
                  {showUnit && <td className="py-3.5 px-3 text-gray-700 font-medium whitespace-nowrap">{row.unitNo}</td>}
                  {isReviewMode && <td className="py-3.5 px-3 text-gray-700 whitespace-nowrap">{row.remarks}</td>}
                  <td className="py-3.5 px-3 text-center text-gray-700">{row.loanProvider}</td>
                  <td className="py-3.5 px-3 text-center text-gray-700 font-medium">{row.ownContribution}</td>
                  <td className="py-3.5 px-3 text-center text-gray-700 font-medium">{row.bankLoan}</td>
                  <td className="py-3.5 px-3 text-center">
                    <span className="inline-flex items-center justify-center min-w-[46px] px-2.5 py-1 rounded-md bg-[#4A1D59] text-white text-xs font-bold">
                      {row.receivablePct}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-center">
                    <span className="inline-flex items-center justify-center min-w-[46px] px-2.5 py-1 rounded-md bg-[#FF6B3D] text-white text-xs font-bold">
                      {row.receivedPct}
                    </span>
                  </td>
                  {activeExtras.map((c) => (
                    <td key={c.id} className="py-3.5 px-3 text-gray-600 whitespace-nowrap">
                      {c.render(row)}
                    </td>
                  ))}
                  <td className="py-3.5 px-3 text-center" onClick={(e) => e.stopPropagation()}>
                    {isCompleted ? (
                      <button
                        type="button"
                        onClick={() => onAction(row, 'view')}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4A1D59] hover:text-[#60337C]"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onAction(row, 'update')}
                        className="h-7 px-6 rounded-md bg-[#5C3471] hover:bg-[#49255C] text-white text-xs font-semibold shadow-2xs transition-colors"
                      >
                        Update
                      </button>
                    )}
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TlPaymentTable;

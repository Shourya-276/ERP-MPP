import { Eye } from 'lucide-react';
import type { TlPaymentRecord } from '../../constants/tlPayment.constants';

interface TlPaymentMobileCardsProps {
  records: TlPaymentRecord[];
  isReviewMode: boolean;
  onCardClick?: (record: TlPaymentRecord) => void;
  onAction: (record: TlPaymentRecord, mode: 'view' | 'update') => void;
}

const TlPaymentMobileCards = ({
  records,
  isReviewMode,
  onCardClick,
  onAction,
}: TlPaymentMobileCardsProps) => {
  if (records.length === 0) {
    return (
      <div className="md:hidden bg-white rounded-2xl p-6 text-center text-sm text-gray-400 border border-gray-100">
        No payment entries match the selected filters.
      </div>
    );
  }

  return (
    <div className="md:hidden space-y-3">
      {records.map((row) => {
        const isCompleted = row.receivedPct === '100%' && !isReviewMode;
        return (
          <article
            key={row.id}
            onClick={() => onCardClick?.(row)}
            className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-2xs space-y-2.5 cursor-pointer"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs text-gray-400 font-medium">
                  {row.unitNo} • {row.loanProvider}
                </p>
                <h3 className="text-base font-bold text-[#1E142D]">{row.customerName}</h3>
                {isReviewMode && (
                  <p className="text-xs font-semibold text-[#E83D0C]">{row.remarks}</p>
                )}
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="px-2 py-0.5 rounded bg-[#4A1D59] text-white text-[11px] font-bold">
                  {row.receivablePct}
                </span>
                <span className="px-2 py-0.5 rounded bg-[#FF6B3D] text-white text-[11px] font-bold">
                  {row.receivedPct}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-gray-100">
              <div>
                <p className="text-gray-400">Own Contribution</p>
                <p className="font-semibold text-gray-800">{row.ownContribution}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-400">Bank Loan</p>
                <p className="font-semibold text-gray-800">{row.bankLoan}</p>
              </div>
            </div>

            <div
              className="pt-2 border-t border-gray-100 flex justify-end"
              onClick={(e) => e.stopPropagation()}
            >
              {isCompleted ? (
                <button
                  type="button"
                  onClick={() => onAction(row, 'view')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4A1D59]"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onAction(row, 'update')}
                  className="h-8 px-5 rounded-lg bg-[#5C3471] text-white text-xs font-semibold"
                >
                  Update
                </button>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default TlPaymentMobileCards;

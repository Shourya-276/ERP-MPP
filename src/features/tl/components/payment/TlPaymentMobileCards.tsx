import { History, MessageCircle, MessageSquareText, Trash2 } from 'lucide-react';
import type { TlPaymentRecord } from '../../constants/tlPayment.constants';

interface TlPaymentMobileCardsProps {
  records: TlPaymentRecord[];
  isReviewMode: boolean;
  onCardClick?: (record: TlPaymentRecord) => void;
  onAction: (
    action: 'comments' | 'history' | 'whatsapp' | 'delete',
    record: TlPaymentRecord
  ) => void;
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
        No payment records match the selected filters.
      </div>
    );
  }

  return (
    <div className="md:hidden space-y-3">
      {records.map((row) => (
        <article
          key={row.id}
          onClick={() => onCardClick?.(row)}
          className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-2xs space-y-2.5 cursor-pointer"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs text-gray-400 font-medium">
                {row.unitNo} • {row.maskedMobile} • {row.bookingDate}
              </p>
              <h3 className="text-base font-bold text-[#1E142D]">{row.customerName}</h3>
              {isReviewMode && (
                <p className="text-xs font-semibold text-[#E83D0C]">{row.remarks}</p>
              )}
            </div>
            <span className="px-2.5 py-0.5 rounded-md bg-[#6EE7B7] text-[#065F46] text-xs font-bold shrink-0">
              {row.status}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-gray-100">
            <div>
              <p className="text-gray-400">Rcvd ({row.rcvdPct})</p>
              <p className="font-semibold text-[#4A1D59]">{row.rcvdAmount}</p>
            </div>
            <div className="text-right">
              <p className="text-gray-400">Rcvbl ({row.rcvblPct})</p>
              <p className="font-semibold text-[#E83D0C]">{row.rcvblAmount}</p>
            </div>
          </div>

          <div
            className="pt-2 border-t border-gray-100 flex items-center justify-end gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" aria-label="Comments" onClick={() => onAction('comments', row)} className="text-[#60337C] p-1">
              <MessageSquareText className="w-4 h-4" />
            </button>
            <button type="button" aria-label="History" onClick={() => onAction('history', row)} className="text-[#2563EB] p-1">
              <History className="w-4 h-4" />
            </button>
            <button type="button" aria-label="WhatsApp" onClick={() => onAction('whatsapp', row)} className="text-emerald-500 p-1">
              <MessageCircle className="w-4 h-4" />
            </button>
            <button type="button" aria-label="Delete" onClick={() => onAction('delete', row)} className="text-red-500 p-1">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </article>
      ))}
    </div>
  );
};

export default TlPaymentMobileCards;

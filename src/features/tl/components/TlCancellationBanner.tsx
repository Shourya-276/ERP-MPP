import { ChevronDown, ChevronUp, Plus, X } from 'lucide-react';

interface TlCancellationBannerProps {
  cancelledCount: number;
  reviewExpanded: boolean;
  onToggleReview: () => void;
  onAddLead: () => void;
}

const TlCancellationBanner = ({
  cancelledCount,
  reviewExpanded,
  onToggleReview,
  onAddLead,
}: TlCancellationBannerProps) => {
  return (
    <div className="flex flex-col md:flex-row items-stretch md:items-center gap-9">
      <div className="relative flex-1 rounded-2xl bg-[#FF9980]/15 border border-[#FF9980] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        {!reviewExpanded && (
          <span
            aria-hidden="true"
            className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#E83E0D] text-white text-[11px] font-bold flex items-center justify-center shadow-xs"
          >
            !
          </span>
        )}

        <div>
          <p className="text-sm font-bold text-[#E83D0C]">
            Leads Cancellations that need your approval
          </p>
          <p className="text-xs text-gray-500">Avg. delay 2.3 days</p>
        </div>

        <div className="flex items-center gap-3 ml-auto">
          <button
            type="button"
            onClick={onToggleReview}
            className="inline-flex items-center gap-1 text-sm font-bold text-[#E83D0C]"
          >
            <span>{cancelledCount} Leads</span>
            {reviewExpanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronUp className="w-4 h-4" />
            )}
          </button>

          {reviewExpanded ? (
            <button
              type="button"
              aria-label="Close cancelled leads review"
              onClick={onToggleReview}
              className="p-1.5 rounded-lg text-[#E83D0C] hover:bg-[#FF9980]/25"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onToggleReview}
              className="w-[150px] sm:w-[213px] h-12 rounded-xl bg-[#E83E0D] hover:bg-[#CF3509] text-white text-sm font-bold shadow-xs transition-colors"
            >
              Review
            </button>
          )}
        </div>
      </div>

      {!reviewExpanded && (
        <button
          type="button"
          onClick={onAddLead}
          className="h-12 px-8 rounded-xl bg-[#60337C] hover:bg-[#3A1447] text-white text-xs font-bold inline-flex items-center justify-center gap-2 shadow-xs transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Lead</span>
        </button>
      )}
    </div>
  );
};

export default TlCancellationBanner;

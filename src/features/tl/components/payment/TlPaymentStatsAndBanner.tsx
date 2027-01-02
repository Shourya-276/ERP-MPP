import {
  ChevronDown,
  ChevronUp,
  CircleDollarSign,
  ClipboardList,
  ShieldCheck,
  Smartphone,
  TrendingDown,
  TrendingUp,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface TlPaymentStatsAndBannerProps {
  pendingCount: number;
  isReviewMode: boolean;
  onToggleReview: () => void;
}

const PAYMENT_STAT_CARDS = [
  { id: 'collected', label: 'Collected', value: '12', trend: '+5.2%', pos: true, bg: 'from-[#E6F0FF] to-[#F3F8FF] border-[#D9E8FF]', iconWrap: 'bg-[#2B7FFF]', icon: Smartphone },
  { id: 'pending', label: 'Pending', value: '9', trend: '+5.2%', pos: true, bg: 'from-[#EFE6FF] to-[#F8F3FF] border-[#E4D5FF]', iconWrap: 'bg-[#8B5CF6]', icon: ClipboardList },
  { id: 'part', label: 'Part-Payments', value: '7', trend: '-5.2%', pos: false, bg: 'from-[#FFE5F1] to-[#FFF3F9] border-[#FFD1E6]', iconWrap: 'bg-[#EC4899]', icon: CircleDollarSign },
  { id: 'completion', label: 'Completion %', value: '48%', trend: '-5.2%', pos: false, bg: 'from-[#FFEBDC] to-[#FFF5ED] border-[#FFD8BD]', iconWrap: 'bg-[#F97316]', icon: ShieldCheck },
];

const TlPaymentStatsAndBanner = ({
  pendingCount,
  isReviewMode,
  onToggleReview,
}: TlPaymentStatsAndBannerProps) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {PAYMENT_STAT_CARDS.map((card) => {
          const Icon = card.icon;
          const TrendIcon = card.pos ? TrendingUp : TrendingDown;
          return (
            <div
              key={card.id}
              className={cn(
                'rounded-2xl px-5 py-4 bg-gradient-to-br border shadow-2xs flex items-center justify-between gap-3',
                card.bg
              )}
            >
              <div className="space-y-1 min-w-0">
                <p className="text-sm font-semibold text-gray-700 truncate">{card.label}</p>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[26px] font-extrabold text-[#1E142D] leading-none">
                    {card.value}
                  </span>
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold',
                      card.pos ? 'bg-emerald-100/80 text-emerald-700' : 'bg-red-100/80 text-red-500'
                    )}
                  >
                    <TrendIcon className="w-3 h-3" />
                    {card.trend}
                  </span>
                </div>
              </div>
              <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0 shadow-xs', card.iconWrap)}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="relative rounded-2xl bg-[#FF9980]/15 border border-[#FF9980] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        {!isReviewMode && (
          <span
            aria-hidden="true"
            className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#E83E0D] text-white text-[11px] font-bold flex items-center justify-center shadow-xs"
          >
            !
          </span>
        )}

        <div>
          <p className="text-sm font-bold text-[#E83D0C]">Pending Payments</p>
          <p className="text-xs text-gray-500">
            Review and complete payments that are currently on hold
          </p>
        </div>

        <div className="flex items-center gap-3 ml-auto">
          <button
            type="button"
            onClick={onToggleReview}
            className="inline-flex items-center gap-1 text-sm font-bold text-[#E83D0C]"
          >
            <span>{pendingCount} Payments</span>
            {isReviewMode ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          </button>

          {isReviewMode ? (
            <button
              type="button"
              aria-label="Close pending payments"
              onClick={onToggleReview}
              className="p-1.5 rounded-lg text-[#E83D0C] hover:bg-[#FF9980]/25"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onToggleReview}
              className="w-[150px] sm:w-[190px] h-11 rounded-xl bg-[#E83E0D] hover:bg-[#CF3509] text-white text-sm font-bold shadow-xs transition-colors"
            >
              Review
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TlPaymentStatsAndBanner;

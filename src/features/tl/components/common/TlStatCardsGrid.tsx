import { TrendingDown, TrendingUp, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export type TlStatTone = 'blue' | 'purple' | 'pink' | 'orange';

export interface TlStatCardItem {
  id: string;
  label: string;
  value: string | number;
  unitOrDenominator?: string;
  trendText?: string;
  isPositive?: boolean;
  tone: TlStatTone;
  icon: LucideIcon;
}

interface TlStatCardsGridProps {
  items: TlStatCardItem[];
}

const TONE_MAP: Record<TlStatTone, { bg: string; iconWrap: string }> = {
  blue: {
    bg: 'from-[#E6F0FF] to-[#F3F8FF] border-[#D9E8FF]',
    iconWrap: 'bg-[#2B7FFF]',
  },
  purple: {
    bg: 'from-[#EFE6FF] to-[#F8F3FF] border-[#E4D5FF]',
    iconWrap: 'bg-[#8B5CF6]',
  },
  pink: {
    bg: 'from-[#FFE5F1] to-[#FFF3F9] border-[#FFD1E6]',
    iconWrap: 'bg-[#EC4899]',
  },
  orange: {
    bg: 'from-[#FFEBDC] to-[#FFF5ED] border-[#FFD8BD]',
    iconWrap: 'bg-[#F97316]',
  },
};

const TlStatCardsGrid = ({ items }: TlStatCardsGridProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
      {items.map((card) => {
        const style = TONE_MAP[card.tone];
        const Icon = card.icon;
        const TrendIcon = card.isPositive ? TrendingUp : TrendingDown;

        return (
          <div
            key={card.id}
            className={cn(
              'rounded-2xl px-5 py-4 bg-gradient-to-br border shadow-2xs flex items-center justify-between gap-3',
              style.bg
            )}
          >
            <div className="space-y-1 min-w-0">
              <p className="text-sm font-semibold text-gray-700 truncate">{card.label}</p>
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-[26px] font-extrabold text-[#1E142D] leading-none">
                  {card.value}
                </span>
                {card.unitOrDenominator && (
                  <span className="text-xs font-bold text-[#1E142D]/80">
                    {card.unitOrDenominator}
                  </span>
                )}
                {card.trendText && (
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold',
                      card.isPositive
                        ? 'bg-emerald-100/80 text-emerald-700'
                        : 'bg-red-100/80 text-red-500'
                    )}
                  >
                    <TrendIcon className="w-3 h-3" />
                    {card.trendText}
                  </span>
                )}
              </div>
            </div>

            <div
              className={cn(
                'w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0 shadow-xs',
                style.iconWrap
              )}
            >
              <Icon className="w-5 h-5" />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TlStatCardsGrid;

import {
  PhoneCall,
  PhoneMissed,
  TrendingDown,
  TrendingUp,
  UserPlus,
  UserX,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { PreSalesLeadStatItem } from '@/features/presales/types/presalesLeads.types';

interface PreSalesLeadsStatsProps {
  items: PreSalesLeadStatItem[];
}

const TONE_STYLES: Record<
  PreSalesLeadStatItem['tone'],
  { card: string; iconWrap: string; icon: typeof UserPlus }
> = {
  blue: {
    card: 'bg-gradient-to-br from-[#E6F0FF] to-[#F3F8FF] border-[#D9E8FF]',
    iconWrap: 'bg-[#2B7FFF]',
    icon: UserPlus,
  },
  purple: {
    card: 'bg-gradient-to-br from-[#EFE6FF] to-[#F8F3FF] border-[#E4D5FF]',
    iconWrap: 'bg-[#8B5CF6]',
    icon: PhoneCall,
  },
  pink: {
    card: 'bg-gradient-to-br from-[#FFE5F1] to-[#FFF3F9] border-[#FFD1E6]',
    iconWrap: 'bg-[#EC4899]',
    icon: PhoneMissed,
  },
  orange: {
    card: 'bg-gradient-to-br from-[#FFEBDC] to-[#FFF5ED] border-[#FFD8BD]',
    iconWrap: 'bg-[#F97316]',
    icon: UserX,
  },
};

const PreSalesLeadsStats = ({ items }: PreSalesLeadsStatsProps) => {
  return (
    <div className="flex gap-3 overflow-x-auto pb-1 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-4 sm:overflow-visible sm:pb-0 no-scrollbar">
      {items.map((item) => {
        const style = TONE_STYLES[item.tone];
        const Icon = style.icon;
        const TrendIcon = item.isPositive ? TrendingUp : TrendingDown;

        return (
          <div
            key={item.id}
            className={cn(
              'min-w-[142px] sm:min-w-0 rounded-2xl p-3.5 sm:px-5 sm:py-4 border shadow-2xs shrink-0 flex flex-col justify-between gap-2',
              style.card
            )}
          >
            {/* Mobile compact header matching App Figma */}
            <div className="flex sm:hidden items-center justify-between gap-2">
              <span className="text-lg font-extrabold text-gray-900">
                {item.mobileValue ?? item.value}
              </span>
              <div
                className={cn(
                  'w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0',
                  style.iconWrap
                )}
              >
                <Icon className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="sm:hidden">
              <p className="text-[11px] font-semibold text-gray-600 truncate">
                {item.label}
              </p>
              <span
                className={cn(
                  'text-[10px] font-bold',
                  item.isPositive ? 'text-emerald-600' : 'text-red-500'
                )}
              >
                {item.mobileTrendText}
              </span>
            </div>

            {/* Desktop layout matching Desktop Figma */}
            <div className="hidden sm:flex items-center justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <p className="text-xs font-semibold text-gray-700 truncate">
                  {item.label}
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-extrabold text-gray-900 leading-none">
                    {item.value}
                  </span>
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold',
                      item.isPositive
                        ? 'bg-emerald-100/80 text-emerald-700'
                        : 'bg-red-100/80 text-red-600'
                    )}
                  >
                    <TrendIcon className="w-3 h-3" />
                    {item.trendText}
                  </span>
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
          </div>
        );
      })}
    </div>
  );
};

export default PreSalesLeadsStats;

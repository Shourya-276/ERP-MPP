import {
  PhoneCall,
  PhoneMissed,
  TrendingDown,
  UserPlus,
  UserX,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const MARKET_VALUE_STATS = [
  {
    id: 'total-value',
    label: 'Total Value',
    value: '₹145 Cr',
    bg: 'from-[#E6F0FF] to-[#F3F8FF] border-[#D9E8FF]',
    iconWrap: 'bg-[#2B7FFF]',
    icon: UserPlus,
  },
  {
    id: 'available-stock',
    label: 'Available Stock',
    value: '102',
    bg: 'from-[#EFE6FF] to-[#F8F3FF] border-[#E4D5FF]',
    iconWrap: 'bg-[#8B5CF6]',
    icon: PhoneCall,
  },
  {
    id: 'units-sold',
    label: 'Units Sold',
    value: '40',
    trend: '-5.2%',
    bg: 'from-[#FFE5F1] to-[#FFF3F9] border-[#FFD1E6]',
    iconWrap: 'bg-[#EC4899]',
    icon: PhoneMissed,
  },
  {
    id: 'absorption-rate',
    label: 'Absorption Rate',
    value: '20',
    trend: '-5.2%',
    bg: 'from-[#FFEBDC] to-[#FFF5ED] border-[#FFD8BD]',
    iconWrap: 'bg-[#F97316]',
    icon: UserX,
  },
];

const TlMarketValueStats = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
      {MARKET_VALUE_STATS.map((card) => {
        const Icon = card.icon;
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
                {card.trend && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-100/80 text-red-500 text-xs font-bold">
                    <TrendingDown className="w-3 h-3" />
                    {card.trend}
                  </span>
                )}
              </div>
            </div>

            <div
              className={cn(
                'w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0 shadow-xs',
                card.iconWrap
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

export default TlMarketValueStats;

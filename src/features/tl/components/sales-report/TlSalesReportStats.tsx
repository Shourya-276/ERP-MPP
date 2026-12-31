import {
  Building2,
  FilePenLine,
  FileText,
  TrendingDown,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const SALES_REPORT_STATS = [
  {
    id: 'bookings-made',
    label: 'Bookings Made',
    value: '23',
    trend: '+5.2%',
    isPositive: true,
    bg: 'from-[#E6F0FF] to-[#F3F8FF] border-[#D9E8FF]',
    iconWrap: 'bg-[#2B7FFF]',
    icon: Building2,
  },
  {
    id: 'value-booked',
    label: 'Value Booked',
    value: '₹14.4Cr',
    trend: '+5.2%',
    isPositive: true,
    bg: 'from-[#EFE6FF] to-[#F8F3FF] border-[#E4D5FF]',
    iconWrap: 'bg-[#8B5CF6]',
    icon: Wallet,
  },
  {
    id: 'pending-docs',
    label: 'Pending Docs',
    value: '7',
    trend: '-5.2%',
    isPositive: false,
    bg: 'from-[#FFE5F1] to-[#FFF3F9] border-[#FFD1E6]',
    iconWrap: 'bg-[#EC4899]',
    icon: FileText,
  },
  {
    id: 'reg-pending',
    label: 'Registration Pending',
    value: '9',
    trend: '-5.2%',
    isPositive: false,
    bg: 'from-[#FFEBDC] to-[#FFF5ED] border-[#FFD8BD]',
    iconWrap: 'bg-[#F97316]',
    icon: FilePenLine,
  },
];

const TlSalesReportStats = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
      {SALES_REPORT_STATS.map((card) => {
        const Icon = card.icon;
        const TrendIcon = card.isPositive ? TrendingUp : TrendingDown;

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
                    card.isPositive ? 'bg-emerald-100/80 text-emerald-700' : 'bg-red-100/80 text-red-500'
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
  );
};

export default TlSalesReportStats;

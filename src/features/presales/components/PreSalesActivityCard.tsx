import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import type { ActivitySummarySection, BucketTone } from '@/features/presales/types/presales.types';
import { clampPercentage } from '@/features/presales/utils/presales.utils';

interface PreSalesActivityCardProps {
  title: string;
  accent: 'blue' | 'purple';
  icon: ReactNode;
  section: ActivitySummarySection;
}

const ACCENT_CLASSES = {
  blue: {
    iconWrap: 'bg-[#E5F0FF] text-[#2B7FFF]',
    percent: 'text-[#2B7FFF]',
    track: 'bg-[#E4F0FF]',
    bar: 'bg-[#2B7FFF]',
  },
  purple: {
    iconWrap: 'bg-[#F0E8FF] text-[#8B5CF6]',
    percent: 'text-[#8B5CF6]',
    track: 'bg-[#F0E8FF]',
    bar: 'bg-[#8B5CF6]',
  },
};

const ROW_TONE_STYLES: Record<
  BucketTone,
  { desktopStyle: string; mobileClass: string; titleClass: string; countClass: string }
> = {
  missed: {
    desktopStyle: 'bg-gradient-to-b from-[#FFF0ED] to-[#FFE5E0] border-t-2 border-t-[#FF9980]',
    mobileClass: 'bg-gradient-to-b from-[#FFF0ED] to-[#FFE5E0] border-t-2 border-t-[#FF9980]',
    titleClass: 'text-red-700',
    countClass: 'text-red-900',
  },
  today: {
    desktopStyle: 'bg-gradient-to-b from-[#EEF6FF] to-white border-t border-t-[#D4E7FF]',
    mobileClass: 'bg-gradient-to-b from-[#EEF6FF] to-white border-t border-t-[#D4E7FF]',
    titleClass: 'text-blue-700',
    countClass: 'text-blue-900',
  },
  upcoming: {
    desktopStyle: 'bg-gradient-to-b from-[#F0FDF4] to-white border-t border-t-[#BBF7D0]',
    mobileClass: 'bg-gradient-to-b from-[#F0FDF4] to-white border-t border-t-[#BBF7D0]',
    titleClass: 'text-emerald-700',
    countClass: 'text-emerald-900',
  },
};

const PreSalesActivityCard = ({
  title,
  accent,
  icon,
  section,
}: PreSalesActivityCardProps) => {
  const palette = ACCENT_CLASSES[accent];
  const rate = clampPercentage(section.completionRate);

  return (
    <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-2xs flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-2.5 mb-3.5">
          <div
            className={cn(
              'w-9 h-9 rounded-xl flex items-center justify-center shrink-0',
              palette.iconWrap
            )}
          >
            {icon}
          </div>
          <h2 className="text-sm sm:text-base font-bold text-gray-900">
            {title}
          </h2>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-medium text-gray-400">
              Completion Rate
            </span>
            <span className={cn('text-xs font-bold', palette.percent)}>
              {rate}%
            </span>
          </div>
          <div className={cn('h-2 w-full rounded-full overflow-hidden', palette.track)}>
            <div
              className={cn('h-full rounded-full transition-all duration-500', palette.bar)}
              style={{ width: `${rate}%` }}
            />
          </div>
        </div>
      </div>

      {/* Mobile horizontal 3-card row matching Figma "App" design */}
      <div className="grid grid-cols-3 gap-2 md:hidden">
        {section.items.map((item) => {
          const tone = ROW_TONE_STYLES[item.tone];
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toast.info(`${item.label}: ${item.mobileCount ?? item.count}`)}
              className={cn(
                'relative rounded-xl p-2 text-left flex flex-col justify-between border border-gray-100',
                tone.mobileClass
              )}
            >
              {item.badgeText && (
                <span className="absolute -top-1.5 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {item.badgeText}
                </span>
              )}
              <span className={cn('text-[11px] font-bold', tone.titleClass)}>
                {item.mobileLabel}
              </span>
              <div className="flex items-center justify-between mt-1">
                <span className={cn('text-base font-extrabold', tone.countClass)}>
                  {item.mobileCount ?? item.count}
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Desktop vertical stacked rows matching Figma Desktop design */}
      <div className="hidden md:block space-y-2.5">
        {section.items.map((item) => {
          const tone = ROW_TONE_STYLES[item.tone];
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toast.info(`${item.label}: ${item.count}`)}
              className={cn(
                'relative w-full rounded-xl px-3.5 py-2.5 flex items-center justify-between text-left border border-gray-100 hover:opacity-95 transition-opacity',
                tone.desktopStyle
              )}
            >
              {item.badgeText && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {item.badgeText}
                </span>
              )}
              <div className="min-w-0">
                <p className={cn('text-xs font-bold', tone.titleClass)}>
                  {item.label}
                </p>
                <p className="text-[11px] text-gray-500 truncate">
                  {item.sublabel}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0 ml-2">
                <span className="text-lg font-bold text-gray-900">
                  {item.count}
                </span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PreSalesActivityCard;

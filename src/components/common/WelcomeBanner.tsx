import { Sparkles } from 'lucide-react';
import saraIllustration from '@/assets/sara-illustration.png';

export interface WelcomeBannerProps {
  userName?: string;
  fallbackName?: string;
  newLeadsCount?: number;
  notificationsCount?: number;
}

function getTimeGreeting(date: Date = new Date()): string {
  const hour = date.getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

const WelcomeBanner = ({
  userName,
  fallbackName = 'Sara',
  newLeadsCount = 7,
  notificationsCount = 5,
}: WelcomeBannerProps) => {
  const displayName = userName?.trim() || fallbackName;
  const greeting = getTimeGreeting();

  return (
    <div
      className="relative mt-2 lg:mt-0 min-h-[144px] sm:min-h-[188px] lg:min-h-[210px] rounded-[20px] bg-gradient-to-r from-[#FFFDF4] via-[#FFF8D8] to-[#FFE783] px-4 py-4 sm:px-6 sm:py-5 flex items-center justify-between overflow-visible border border-[#FDE89D]/60 w-full"
      style={{
        boxShadow:
          '0 12px 28px -10px rgba(250, 204, 21, 0.4), 0 4px 12px -4px rgba(254, 240, 138, 0.45)',
      }}
    >
      <div className="space-y-1.5 sm:space-y-2 z-10 pr-[132px] sm:pr-[196px] xl:pr-[208px] 2xl:pr-[224px] min-w-0">
        <div className="inline-flex items-center gap-1.5 bg-white/95 px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold text-[#7A5901] shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-500 shrink-0" />
          <span className="whitespace-nowrap">Welcome Back</span>
        </div>

        <h1 className="text-lg sm:text-2xl xl:text-[28px] font-bold text-[#1E142D] tracking-tight leading-snug break-words">
          {greeting}, {displayName}!
        </h1>

        <p className="text-[11px] sm:text-xs xl:text-sm text-gray-700 font-medium flex flex-wrap items-center gap-1 sm:gap-1.5">
          <span>You have</span>
          <span className="inline-flex items-center px-2 sm:px-2.5 py-0.5 rounded-md bg-[#4A1D59] text-white text-[10px] sm:text-xs font-semibold whitespace-nowrap">
            {newLeadsCount} new leads
          </span>
          <span>and</span>
          <span className="inline-flex items-center px-2 sm:px-2.5 py-0.5 rounded-md bg-[#4A1D59] text-white text-[10px] sm:text-xs font-semibold whitespace-nowrap">
            {notificationsCount} notifications
          </span>
        </p>

        <p className="text-[11px] sm:text-xs xl:text-[13px] text-gray-700 font-medium pt-0.5">
          Let&apos;s get started!
        </p>
      </div>

      {/* Mobile pop-out Sara illustration (< 640px) */}
      <div className="sm:hidden absolute right-1 bottom-0 w-[138px] h-[168px] overflow-hidden pointer-events-none select-none z-10">
        <img
          src={saraIllustration}
          alt="Sara welcoming illustration"
          className="absolute max-w-none w-[276px] h-[284px] -left-[62px] -top-[33px]"
        />
      </div>

      {/* Tablet, laptop & desktop big pop-out Sara illustration (>= 640px) */}
      <div className="hidden sm:block absolute right-4 md:right-6 2xl:right-10 bottom-0 w-[196px] h-[234px] overflow-hidden pointer-events-none select-none z-10">
        <img
          src={saraIllustration}
          alt="Sara welcoming illustration"
          className="absolute max-w-none w-[392px] h-[404px] -left-[88px] -top-[47px]"
        />
      </div>
    </div>
  );
};

export default WelcomeBanner;

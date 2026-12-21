import { Sparkles } from 'lucide-react';
import saraIllustration from '@/assets/sara-illustration.png';
import { getTimeGreeting } from '@/features/presales/utils/presales.utils';

interface PreSalesWelcomeBannerProps {
  userName?: string;
  newLeadsCount: number;
  notificationsCount: number;
}

const PreSalesWelcomeBanner = ({
  userName,
  newLeadsCount,
  notificationsCount,
}: PreSalesWelcomeBannerProps) => {
  const displayName = userName?.trim() || 'Sara';
  const greeting = getTimeGreeting();

  return (
    <div
      className="relative sm:mt-6 rounded-[20px] bg-gradient-to-r from-[#FFFDF4] via-[#FFF8D8] to-[#FFE783] px-4 py-4 sm:px-6 sm:py-5 flex items-center justify-between overflow-visible border border-[#FDE89D]/60"
      style={{
        boxShadow:
          '0 12px 28px -10px rgba(250, 204, 21, 0.4), 0 4px 12px -4px rgba(254, 240, 138, 0.45)',
      }}
    >
      <div className="space-y-1.5 sm:space-y-2 z-10 pr-24 sm:pr-52">
        <div className="inline-flex items-center gap-1.5 bg-white/95 px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold text-[#7A5901] shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-500" />
          <span>Welcome Back</span>
        </div>

        <h1 className="text-lg sm:text-[28px] font-bold text-[#1E142D] tracking-tight leading-snug">
          {greeting}, {displayName}!
        </h1>

        <p className="text-[11px] sm:text-sm text-gray-700 font-medium flex flex-wrap items-center gap-1 sm:gap-1.5">
          <span>You have</span>
          <span className="inline-flex items-center px-2 sm:px-2.5 py-0.5 rounded-md bg-[#4A1D59] text-white text-[10px] sm:text-xs font-semibold">
            {newLeadsCount} new leads
          </span>
          <span>and</span>
          <span className="inline-flex items-center px-2 sm:px-2.5 py-0.5 rounded-md bg-[#4A1D59] text-white text-[10px] sm:text-xs font-semibold">
            {notificationsCount} notifications
          </span>
        </p>

        <p className="text-[11px] sm:text-[13px] text-gray-700 font-medium pt-0.5">
          Let&apos;s get started!
        </p>
      </div>

      {/* Mobile compact Sara illustration matching App Figma */}
      <div className="sm:hidden absolute right-2 bottom-0 w-[96px] h-[112px] overflow-hidden pointer-events-none select-none z-10">
        <img
          src={saraIllustration}
          alt="Sara welcoming illustration"
          className="absolute max-w-none w-[192px] h-[192px] -left-[43px] -top-[29px]"
        />
      </div>

      {/* Desktop pop-out Sara illustration matching Desktop Figma */}
      <div className="hidden sm:block absolute right-6 lg:right-10 bottom-0 w-[177px] h-[207px] overflow-hidden pointer-events-none select-none z-10">
        <img
          src={saraIllustration}
          alt="Sara welcoming illustration"
          className="absolute max-w-none w-[354px] h-[354px] -left-[80px] -top-[53px]"
        />
      </div>
    </div>
  );
};

export default PreSalesWelcomeBanner;

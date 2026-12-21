import { Sparkles } from 'lucide-react';
import saraIllustration from '@/assets/sara-illustration.png';

interface WelcomeBannerProps {
  userName?: string;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

const WelcomeBanner = ({ userName }: WelcomeBannerProps) => {
  const displayName = userName?.trim() || 'Operations';

  return (
    <div
      className="relative sm:mt-6 rounded-[20px] bg-gradient-to-r from-[#FFFDF4] via-[#FFF8D8] to-[#FFE783] px-6 py-5 flex items-center justify-between overflow-visible border border-[#FDE89D]/60"
      style={{
        boxShadow:
          '0 12px 28px -10px rgba(250, 204, 21, 0.4), 0 4px 12px -4px rgba(254, 240, 138, 0.45)',
      }}
    >
      <div className="space-y-2 z-10 sm:pr-52">
        <div className="inline-flex items-center gap-1.5 bg-white/95 px-3.5 py-1 rounded-full text-xs font-semibold text-[#7A5901] shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Welcome Back</span>
        </div>

        <h1 className="text-2xl sm:text-[28px] font-bold text-[#1E142D] tracking-tight leading-snug">
          {getGreeting()}, {displayName}!
        </h1>

        <p className="text-xs sm:text-sm text-gray-700 font-medium flex flex-wrap items-center gap-1.5">
          <span>You have</span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#60337C] text-white text-xs font-semibold">
            7 new leads
          </span>
          <span>and</span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#60337C] text-white text-xs font-semibold">
            5 notifications
          </span>
        </p>

        <p className="text-xs sm:text-[13px] text-gray-700 font-medium pt-0.5">
          Let&apos;s get started!
        </p>
      </div>

      <div className="hidden sm:block absolute right-6 lg:right-10 bottom-0 w-[197px] h-[207px] overflow-hidden pointer-events-none select-none z-10">
        <img
          src={saraIllustration}
          alt="Sara welcoming illustration"
          className="absolute max-w-none w-[354px] h-[354px] -left-[80px] -top-[26px]"
        />
      </div>
    </div>
  );
};

export default WelcomeBanner;

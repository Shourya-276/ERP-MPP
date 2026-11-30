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
    <div className="relative rounded-2xl bg-gradient-to-r from-[#FFF5CC] via-[#FFF9DE] to-[#FFE999] p-5 sm:p-6 flex items-center justify-between overflow-hidden shadow-sm border border-amber-100">
      <div className="space-y-2.5 z-10">
        <div className="inline-flex items-center gap-1.5 bg-white/80 backdrop-blur-xs px-3 py-1 rounded-full text-[11px] font-bold text-[#7A5901] shadow-2xs">
          <Sparkles className="w-3 h-3 text-amber-500" />
          <span>Welcome Back</span>
        </div>

        <h1 className="text-xl sm:text-2xl font-extrabold text-[#1a1a1a] tracking-tight">
          {getGreeting()}, {displayName}!
        </h1>

        <p className="text-xs sm:text-sm text-gray-700 font-medium flex flex-wrap items-center gap-1.5">
          <span>You have</span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#4A1D59] text-white text-xs font-bold">
            7 new leads
          </span>
          <span>and</span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#4A1D59] text-white text-xs font-bold">
            5 notifications
          </span>
        </p>

        <p className="text-xs text-gray-600 font-medium">Let&apos;s get started!</p>
      </div>

      <div className="hidden sm:block shrink-0 z-10">
        <img
          src={saraIllustration}
          alt="Welcome illustration"
          className="h-32 w-auto object-contain"
        />
      </div>
    </div>
  );
};

export default WelcomeBanner;

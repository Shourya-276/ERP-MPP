import { Sparkles } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import buildingBehindMan from '@/assets/building-behind-man.png';
import manProjectIllustration from '@/assets/man-project.png';
import saraIllustration from '@/assets/sara-illustration.png';

export interface WelcomeBannerProps {
  userName?: string;
  fallbackName?: string;
  title?: string;
  gender?: 'male' | 'female';
  showBuilding?: boolean;
  newLeadsCount?: number;
  notificationsCount?: number;
}

const MALE_NAMES = new Set([
  'raj', 'rohan', 'rahul', 'arjun', 'vikram', 'jay', 'nishant',
  'rohit', 'varun', 'amit', 'suresh', 'shourya', 'system admin',
]);

function getTimeGreeting(date: Date = new Date()): string {
  const hour = date.getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

function resolveGender(explicitGender?: 'male' | 'female', name?: string): 'male' | 'female' {
  if (explicitGender) return explicitGender;
  const normalized = name?.trim().toLowerCase() ?? '';
  const firstWord = normalized.split(/\s+/)[0] ?? '';
  return MALE_NAMES.has(normalized) || MALE_NAMES.has(firstWord) ? 'male' : 'female';
}

const WelcomeBanner = ({
  userName,
  fallbackName = 'Sara',
  title,
  gender,
  showBuilding = false,
  newLeadsCount = 7,
  notificationsCount = 5,
}: WelcomeBannerProps) => {
  const { user } = useAuth();
  const displayName = userName?.trim() || user?.name?.trim() || fallbackName;
  const greeting = getTimeGreeting();
  const headingText = title ?? `${greeting}, ${displayName}!`;
  const effectiveGender = resolveGender(gender ?? user?.gender, displayName);
  const isMale = effectiveGender === 'male';
  const personImage = isMale ? manProjectIllustration : saraIllustration;

  return (
    <div
      className="relative mt-2 lg:mt-0 min-h-[144px] sm:min-h-[188px] lg:min-h-[210px] rounded-[20px] bg-gradient-to-r from-[#FFFDF4] via-[#FFF8D8] to-[#FFE783] px-4 py-4 sm:px-6 sm:py-5 flex items-center justify-between overflow-visible border border-[#FDE89D]/60 w-full"
      style={{
        boxShadow:
          '0 12px 28px -10px rgba(250, 204, 21, 0.4), 0 4px 12px -4px rgba(254, 240, 138, 0.45)',
      }}
    >
      <div className="space-y-1.5 sm:space-y-2 z-10 pr-[136px] sm:pr-[204px] xl:pr-[228px] min-w-0">
        <div className="inline-flex items-center gap-1.5 bg-white/95 px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold text-[#7A5901] shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-500 shrink-0" />
          <span className="whitespace-nowrap">Welcome Back</span>
        </div>

        <h1 className="text-lg sm:text-2xl xl:text-[28px] font-bold text-[#1E142D] tracking-tight leading-snug break-words">
          {headingText}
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

      {showBuilding && isMale && (
        <img
          src={buildingBehindMan}
          alt="Project building"
          className="hidden sm:block absolute right-[135px] md:right-[155px] 2xl:right-[180px] bottom-0 h-[212px] w-auto object-contain pointer-events-none select-none z-0 opacity-95"
        />
      )}

      {/* Mobile pop-out person illustration (< 640px) */}
      <div className="sm:hidden absolute right-1 bottom-0 w-[138px] h-[168px] overflow-hidden pointer-events-none select-none z-10 flex items-end justify-center">
        <img
          src={personImage}
          alt={`${displayName} welcoming illustration`}
          className={
            isMale
              ? 'w-[140px] h-[168px] object-contain object-bottom'
              : 'absolute max-w-none w-[276px] h-[284px] -left-[62px] -top-[33px]'
          }
        />
      </div>

      {/* Tablet, laptop & desktop big pop-out person illustration (>= 640px) */}
      <div className="hidden sm:flex absolute right-4 md:right-6 2xl:right-10 bottom-0 w-[196px] h-[234px] overflow-hidden pointer-events-none select-none z-10 items-end justify-center">
        <img
          src={personImage}
          alt={`${displayName} welcoming illustration`}
          className={
            isMale
              ? 'w-[196px] h-[230px] object-contain object-bottom'
              : 'absolute max-w-none w-[392px] h-[404px] -left-[88px] -top-[47px]'
          }
        />
      </div>
    </div>
  );
};

export default WelcomeBanner;

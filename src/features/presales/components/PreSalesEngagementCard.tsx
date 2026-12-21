import { ChevronRight, Phone, Users } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import type { EngagementTone, LeadEngagementTier } from '@/features/presales/types/presales.types';

interface PreSalesEngagementCardProps {
  tiers: LeadEngagementTier[];
}

const ENGAGEMENT_STYLES: Record<
  EngagementTone,
  {
    dot: string;
    text: string;
    cardBg: string;
  }
> = {
  red: {
    dot: 'bg-[#F87171]',
    text: 'text-[#E11D48]',
    cardBg: 'bg-gradient-to-b from-[#FFF5F5] to-white border-t border-t-[#FFCCCB]',
  },
  amber: {
    dot: 'bg-[#FBBF24]',
    text: 'text-[#D97706]',
    cardBg: 'bg-gradient-to-b from-[#FFFBF0] to-white border-t border-t-[#FFE4B3]',
  },
  teal: {
    dot: 'bg-[#2DD4BF]',
    text: 'text-[#0D9488]',
    cardBg: 'bg-gradient-to-b from-[#F0FDFA] to-white border-t border-t-[#99F6E4]',
  },
};

function renderPhoneIcons(count: 1 | 3, colorClass: string) {
  return (
    <span className={cn('inline-flex items-center gap-0.5', colorClass)}>
      {Array.from({ length: count }).map((_, idx) => (
        <Phone key={idx} className="w-3 h-3" />
      ))}
    </span>
  );
}

const PreSalesEngagementCard = ({ tiers }: PreSalesEngagementCardProps) => {
  return (
    <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-2xs flex flex-col justify-between">
      <div className="flex items-center gap-2.5 mb-4">
        <div className="w-9 h-9 rounded-xl bg-[#FFF6E5] text-[#D97706] flex items-center justify-center shrink-0">
          <Users className="w-4 h-4" />
        </div>
        <h2 className="text-sm sm:text-base font-bold text-gray-900">
          Lead Engagement
        </h2>
      </div>

      {/* Mobile 3-column layout matching Figma "App" view */}
      <div className="grid grid-cols-3 gap-2 md:hidden">
        {tiers.map((tier) => {
          const style = ENGAGEMENT_STYLES[tier.tone];
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => toast.info(`${tier.label}: ${tier.count} leads`)}
              className={cn(
                'rounded-xl p-2 text-left border border-gray-100 flex flex-col justify-between',
                style.cardBg
              )}
            >
              <div>
                <p className={cn('text-[11px] font-bold', style.text)}>
                  {tier.label}
                </p>
                <div className="mt-0.5">
                  {renderPhoneIcons(tier.phoneCount, style.text)}
                </div>
              </div>
              <div className="flex items-center justify-between mt-1.5">
                <span className="text-base font-extrabold text-gray-900">
                  {tier.count}
                </span>
                <ChevronRight className={cn('w-3.5 h-3.5', style.text)} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Desktop vertical cards matching Figma Desktop view */}
      <div className="hidden md:block space-y-3">
        {tiers.map((tier) => {
          const style = ENGAGEMENT_STYLES[tier.tone];
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => toast.info(`${tier.label}: ${tier.count} leads`)}
              className={cn(
                'w-full rounded-xl p-3 border border-gray-100 flex items-center justify-between text-left hover:opacity-95 transition-opacity',
                style.cardBg
              )}
            >
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className={cn('w-2 h-2 rounded-full', style.dot)} />
                  <span className={cn('text-sm font-bold', style.text)}>
                    {tier.label}
                  </span>
                  {renderPhoneIcons(tier.phoneCount, style.text)}
                </div>
                <p className="text-[11px] text-gray-500 pl-4">
                  {tier.sublabel}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <span className="text-xl font-bold text-gray-900">
                  {tier.count}
                </span>
                <ChevronRight className={cn('w-4 h-4', style.text)} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PreSalesEngagementCard;

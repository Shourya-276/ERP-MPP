import { AlertCircle, TrendingDown, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { KeyInsightItem } from '@/features/presales/types/presalesReports.types';

interface ReportKeyInsightsCardProps {
  insights: KeyInsightItem[];
}

const INSIGHT_STYLES: Record<
  KeyInsightItem['tone'],
  { wrap: string; icon: typeof AlertCircle; iconWrap: string }
> = {
  orange: {
    wrap: 'bg-[#FFF7ED] border-[#FFEDD5]',
    icon: AlertCircle,
    iconWrap: 'bg-white text-orange-500',
  },
  yellow: {
    wrap: 'bg-[#FEFCE8] border-[#FEF9C3]',
    icon: TrendingDown,
    iconWrap: 'bg-white text-amber-500',
  },
  blue: {
    wrap: 'bg-[#F0F9FF] border-[#E0F2FE]',
    icon: Users,
    iconWrap: 'bg-white text-sky-500',
  },
};

const ReportKeyInsightsCard = ({ insights }: ReportKeyInsightsCardProps) => {
  return (
    <section className="space-y-3">
      <h2 className="text-sm font-bold text-[#1E142D]">Key Insights</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {insights.map((insight) => {
          const style = INSIGHT_STYLES[insight.tone];
          const Icon = style.icon;
          return (
            <div
              key={insight.id}
              className={cn(
                'rounded-xl p-3.5 border flex items-start gap-2.5',
                style.wrap
              )}
            >
              <div
                className={cn(
                  'w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-2xs',
                  style.iconWrap
                )}
              >
                <Icon className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs font-bold text-[#1E142D] leading-snug">
                  {insight.title}
                </h3>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  {insight.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ReportKeyInsightsCard;

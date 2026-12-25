import { Target } from 'lucide-react';
import type { PreSalesTargetMetrics } from '@/features/presales/types/presales.types';
import { clampPercentage } from '@/features/presales/utils/presales.utils';

interface PreSalesTargetCardProps {
  metrics: PreSalesTargetMetrics;
}

const PreSalesTargetCard = ({ metrics }: PreSalesTargetCardProps) => {
  const safePercent = clampPercentage(metrics.percentage);
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (safePercent / 100) * circumference;

  return (
    <div
      className="flex-1 rounded-2xl p-3.5 border border-emerald-200/70 shadow-2xs flex flex-col justify-between"
      style={{
        background: 'linear-gradient(135deg, #D8F5DC 0%, #EFFBF0 100%)',
      }}
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
          <Target className="w-3.5 h-3.5 text-emerald-700" />
        </div>
        <h2 className="text-xs sm:text-sm font-extrabold text-gray-900">
          My Achieved Target
        </h2>
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-1 flex-wrap">
            <span className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
              {metrics.completedCalls}
            </span>
            <span className="text-xs font-semibold text-gray-500">
              /{metrics.targetCalls} Calls done
            </span>
          </div>

          <div className="hidden md:block mt-2.5">
            <div className="h-2 w-full rounded-full bg-emerald-200/80 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-500"
                style={{ width: `${safePercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Circular gauge shown on Mobile ("App" Figma design) */}
        <div className="md:hidden relative w-14 h-14 flex items-center justify-center shrink-0">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 64 64">
            <circle
              cx="32"
              cy="32"
              r={radius}
              stroke="currentColor"
              strokeWidth="5"
              fill="transparent"
              className="text-emerald-200/90"
            />
            <circle
              cx="32"
              cy="32"
              r={radius}
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              fill="transparent"
              className="text-emerald-600 transition-all duration-500"
            />
          </svg>
          <span className="absolute text-[11px] font-extrabold text-gray-900">
            {safePercent}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default PreSalesTargetCard;

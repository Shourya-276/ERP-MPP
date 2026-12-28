import {
  Building,
  Car,
  ClipboardCheck,
  Eye,
  FileCheck2,
  Home,
  Hourglass,
  MapPin,
  Percent,
  XSquare,
} from 'lucide-react';
import {
  TL_PROJECT_BOOKING_STATS,
  TL_PROJECT_PROGRESS_ROWS,
  type TlBookingStatItem,
  type TlProjectProgressCardItem,
} from '../constants/tlProject.constants';

interface TlProjectStatsProps {
  onViewLocationSummary: () => void;
}

const BOOKING_ICONS: Record<TlBookingStatItem['iconType'], typeof Hourglass> = {
  hourglass: Hourglass,
  approved: ClipboardCheck,
  unapproved: FileCheck2,
  rejected: XSquare,
};

const PROGRESS_ICONS: Record<TlProjectProgressCardItem['iconType'], typeof Home> = {
  home: Home,
  car: Car,
  building: Building,
  percent: Percent,
  eye: Eye,
  pin: MapPin,
};

const TlProjectStats = ({ onViewLocationSummary }: TlProjectStatsProps) => {
  return (
    <div className="space-y-3">
      {/* Row 1: 4 Booking Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {TL_PROJECT_BOOKING_STATS.map((item) => {
          const Icon = BOOKING_ICONS[item.iconType];
          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-4 border border-gray-100 shadow-2xs space-y-3"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-baseline gap-2 min-w-0">
                  <span className="text-2xl font-extrabold text-[#1E142D]">
                    {item.value}
                  </span>
                  <span className="text-xs font-medium text-gray-600 leading-tight">
                    {item.label}
                  </span>
                </div>
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: item.iconBg }}
                >
                  <Icon className="w-5 h-5" style={{ color: item.iconColor }} />
                </div>
              </div>

              <div
                className="h-1.5 w-full rounded-full overflow-hidden"
                style={{ backgroundColor: `${item.iconBg}55` }}
              >
                <div
                  className="h-full rounded-full"
                  style={{ width: `${item.percent}%`, backgroundColor: item.barColor }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Rows 2-4: Progress Stat Pairs */}
      {TL_PROJECT_PROGRESS_ROWS.map((pair, idx) => (
        <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {pair.map((card) => {
            const Icon = PROGRESS_ICONS[card.iconType];
            return (
              <div
                key={card.id}
                className="bg-white rounded-2xl p-4 border border-gray-100 shadow-2xs space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-xl sm:text-2xl font-extrabold text-[#1E142D]">
                        {card.value}
                      </span>
                      {card.subValue && (
                        <span className="text-xs font-semibold text-gray-400">
                          {card.subValue}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-xs sm:text-sm font-medium text-gray-600">
                        {card.label}
                      </p>
                      {card.hasViewMore && (
                        <button
                          type="button"
                          onClick={onViewLocationSummary}
                          className="text-xs font-semibold text-[#60337C] underline underline-offset-2 hover:text-[#3D1D52]"
                        >
                          View More
                        </button>
                      )}
                    </div>
                  </div>

                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: card.iconBg }}
                  >
                    <Icon className="w-5 h-5" style={{ color: card.iconColor }} />
                  </div>
                </div>

                <div
                  className="h-1.5 w-full rounded-full overflow-hidden"
                  style={{ backgroundColor: `${card.iconBg}55` }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${card.percent}%`, backgroundColor: card.barColor }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default TlProjectStats;

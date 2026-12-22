import { Bell, ChevronRight, Phone } from 'lucide-react';
import { toast } from 'sonner';
import type { PreSalesAlertItem } from '@/features/presales/types/presales.types';

interface PreSalesAlertsCardProps {
  alerts: PreSalesAlertItem[];
}

const PreSalesAlertsCard = ({ alerts }: PreSalesAlertsCardProps) => {
  return (
    <div
      className="flex-1 rounded-2xl p-3.5 border border-red-200/60 shadow-2xs flex flex-col justify-between"
      style={{
        background: 'linear-gradient(135deg, #FCD5D3 0%, #FFEFEF 100%)',
      }}
    >
      <div className="flex items-center gap-1.5 mb-2.5">
        <Bell className="w-3.5 h-3.5 text-red-600 md:hidden" />
        <h2 className="text-xs sm:text-sm font-extrabold text-gray-900">
          Alerts
        </h2>
      </div>

      <div className="space-y-2">
        {alerts.map((alert) => (
          <button
            key={alert.id}
            type="button"
            onClick={() => toast.info(`${alert.label}: ${alert.count}`)}
            className="w-full bg-white/90 hover:bg-white rounded-xl px-3 py-2.5 flex items-center justify-between border border-red-100 shadow-2xs transition-colors text-left"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-red-100/90 text-red-500 flex items-center justify-center shrink-0">
                <Phone className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs font-bold text-gray-800 truncate">
                {alert.label}
              </span>
            </div>

            <div className="flex items-center gap-0.5 shrink-0 ml-2">
              <span className="text-base sm:text-lg font-extrabold text-red-600">
                {alert.count}
              </span>
              <ChevronRight className="w-4 h-4 text-red-500" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default PreSalesAlertsCard;

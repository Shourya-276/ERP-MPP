import { Box, ChevronRight, Clock, CreditCard, Target, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { TL_ALERTS } from '../constants/tl.constants';
import type { TlAlertItem } from '../types/tl.types';

const renderAlertIcon = (type: TlAlertItem['icon']) => {
  if (type === 'clock') return <Clock className="w-4 h-4 text-red-400" />;
  if (type === 'card') return <CreditCard className="w-4 h-4 text-red-400" />;
  if (type === 'trash') return <Trash2 className="w-4 h-4 text-red-400" />;
  return <Box className="w-4 h-4 text-red-400" />;
};

const TlTargetAlertsColumn = () => {
  return (
    <div className="w-full lg:w-[270px] xl:w-[295px] shrink-0 flex flex-col gap-3">
      {/* My Achieved Target */}
      <div className="rounded-2xl p-4 bg-gradient-to-br from-[#DCFCE7] to-[#F0FDF4] border border-[#BBF7D0] shadow-2xs space-y-2.5">
        <div className="flex items-center gap-2 text-xs font-bold text-[#14532D]">
          <Target className="w-4 h-4 text-emerald-600" />
          <span>My Achieved Target</span>
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl font-extrabold text-[#1E142D]">132</span>
          <span className="text-xs font-medium text-gray-500">/ 250</span>
          <span className="text-[11px] text-gray-500 ml-1">Bookings done</span>
        </div>
        <div className="w-full h-2 rounded-full bg-white/80 overflow-hidden">
          <div className="h-full rounded-full bg-emerald-500" style={{ width: '53%' }} />
        </div>
      </div>

      {/* Alerts */}
      <div className="rounded-2xl p-4 bg-gradient-to-br from-[#FFE4E2] to-[#FFF1F0] border border-[#FECACA] shadow-2xs space-y-3 flex-1">
        <h3 className="text-sm font-bold text-[#7F1D1D]">Alerts</h3>

        <div className="space-y-2.5">
          {TL_ALERTS.map((alert) => (
            <button
              key={alert.id}
              type="button"
              onClick={() => toast.info(`${alert.label}: ${alert.count} items pending`)}
              className="w-full rounded-xl bg-white/85 hover:bg-white px-3 py-2.5 border border-red-100 flex items-center justify-between gap-2 transition-colors text-left"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
                  {renderAlertIcon(alert.icon)}
                </div>
                <span className="text-xs font-semibold text-gray-700 leading-tight">
                  {alert.label}
                </span>
              </div>
              <div className="flex items-center gap-1 shrink-0 text-red-500 font-bold text-sm">
                <span>{alert.count}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TlTargetAlertsColumn;

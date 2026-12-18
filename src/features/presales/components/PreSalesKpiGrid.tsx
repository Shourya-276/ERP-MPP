import { AlertTriangle, Phone, Ticket, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { KpiTone, PreSalesKpiItem } from '@/features/presales/types/presales.types';

interface PreSalesKpiGridProps {
  items: PreSalesKpiItem[];
}

const KPI_ICON_STYLES: Record<KpiTone, string> = {
  blue: 'bg-[#DBEAFE] text-[#2563EB]',
  purple: 'bg-[#EDE9FE] text-[#7C3AED]',
  green: 'bg-[#DCFCE7] text-[#16A34A]',
  orange: 'bg-[#FFEDD5] text-[#EA580C]',
};

function renderKpiIcon(id: PreSalesKpiItem['id']) {
  if (id === 'total-leads') return <Ticket className="w-4 h-4" />;
  if (id === 'calls-done') return <Phone className="w-4 h-4" />;
  if (id === 'total-visits') return <Users className="w-4 h-4" />;
  return <AlertTriangle className="w-4 h-4" />;
}

const PreSalesKpiGrid = ({ items }: PreSalesKpiGridProps) => {
  return (
    <div className="flex md:grid md:grid-cols-4 overflow-x-auto md:overflow-visible no-scrollbar gap-2.5 pb-1 md:pb-0 snap-x">
      {items.map((kpi) => (
        <div
          key={kpi.id}
          className="min-w-[140px] sm:min-w-[155px] md:min-w-0 shrink-0 md:shrink flex-1 snap-start bg-white rounded-xl p-3 border border-gray-100 shadow-2xs flex flex-col justify-between gap-2"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xl lg:text-2xl font-extrabold text-gray-900 tracking-tight leading-none">
                <span className="md:hidden">{kpi.mobileValue ?? kpi.value}</span>
                <span className="hidden md:inline">{kpi.value}</span>
              </p>
              <p className="text-[10px] mt-1 font-bold text-emerald-600 leading-tight">
                {kpi.trendLabel}{' '}
                <span className="font-medium text-gray-400">vs last period</span>
              </p>
            </div>
            <div
              className={cn(
                'w-9 h-9 rounded-full flex items-center justify-center shrink-0',
                KPI_ICON_STYLES[kpi.tone]
              )}
            >
              {renderKpiIcon(kpi.id)}
            </div>
          </div>

          <p className="text-xs font-bold text-gray-800">{kpi.label}</p>
        </div>
      ))}
    </div>
  );
};

export default PreSalesKpiGrid;

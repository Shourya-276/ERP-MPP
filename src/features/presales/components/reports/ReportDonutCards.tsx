import { AlertTriangle } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { cn } from '@/lib/utils';
import type {
  DonutReportCardData,
  DonutSliceItem,
} from '@/features/presales/types/presalesReports.types';

interface ReportDonutCardsProps {
  siteVisitExecution: DonutReportCardData;
  leadEngagement: DonutReportCardData;
}

const DonutTooltip = ({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: DonutSliceItem }>;
}) => {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;

  return (
    <div className="rounded-xl bg-white px-3 py-2 shadow-lg border border-gray-100 text-[11px] space-y-0.5">
      <p className="font-bold text-gray-900">{item.name}</p>
      <p className="font-extrabold text-[#1E142D]">{item.value}</p>
      {item.calloutSubtitle && (
        <p className="text-[10px] font-medium text-amber-600 flex items-center gap-1">
          <AlertTriangle className="w-3 h-3 shrink-0" />
          <span>{item.calloutSubtitle}</span>
        </p>
      )}
    </div>
  );
};

const SingleDonutCard = ({ data }: { data: DonutReportCardData }) => {
  const isOrange = data.calloutTone === 'orange';

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-2xs flex flex-col justify-between">
      <h2 className="text-sm font-bold text-[#1E142D] mb-2">{data.title}</h2>

      {/* Desktop Recharts Donut */}
      <div className="hidden md:flex flex-col items-center">
        <div className="w-full h-[195px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data.slices}
                dataKey="value"
                nameKey="name"
                innerRadius={52}
                outerRadius={82}
                paddingAngle={3}
                stroke="none"
              >
                {data.slices.map((slice) => (
                  <Cell key={slice.name} fill={slice.color} />
                ))}
              </Pie>
              <Tooltip content={<DonutTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
          {data.slices.map((slice) => (
            <div key={slice.name} className="flex items-center gap-1.5 text-[11px]">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: slice.color }}
              />
              <span className="font-medium text-gray-500">
                {slice.legendLabel}
              </span>
            </div>
          ))}
        </div>

        <p className="text-sm font-extrabold text-[#1E142D] mt-2">
          {data.totalValue} {data.totalSuffix}
        </p>
      </div>

      {/* Mobile App layout with centered ring label + right callout box */}
      <div className="md:hidden grid grid-cols-[120px_1fr] gap-3 items-center mt-1">
        <div className="relative w-[120px] h-[120px] mx-auto">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data.slices}
                dataKey="value"
                nameKey="name"
                innerRadius={36}
                outerRadius={54}
                paddingAngle={2}
                stroke="none"
              >
                {data.slices.map((slice) => (
                  <Cell key={slice.name} fill={slice.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-base font-extrabold text-[#1E142D] leading-none">
              {data.mobileTotalValue}
            </span>
            <span className="text-[10px] text-gray-400 font-medium mt-0.5">
              Total
            </span>
          </div>
        </div>

        <div className="space-y-2.5 min-w-0">
          <div
            className={cn(
              'rounded-xl p-2.5 border',
              isOrange
                ? 'bg-[#FFF5EE] border-[#FCD9BD] text-amber-800'
                : 'bg-[#EEFCF3] border-[#BBF7D0] text-emerald-800'
            )}
          >
            <p className="text-[10px] font-semibold flex items-center gap-1">
              <AlertTriangle className="w-3 h-3 shrink-0" />
              <span>{data.calloutTitle}</span>
            </p>
            <p className="text-sm font-extrabold mt-0.5">{data.calloutValue}</p>
            <p className="text-[10px] opacity-80 truncate">
              {data.calloutSubtitle}
            </p>
          </div>

          <div className="space-y-1">
            {data.slices.map((slice) => (
              <div
                key={slice.name}
                className="flex items-center gap-1.5 text-[10px] text-gray-600"
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: slice.color }}
                />
                <span className="truncate">{slice.legendLabel}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ReportDonutCards = ({
  siteVisitExecution,
  leadEngagement,
}: ReportDonutCardsProps) => {
  return (
    <div className="md:bg-[#EAF1FF]/75 md:rounded-2xl md:p-3.5 md:border md:border-[#DCE8FF]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SingleDonutCard data={siteVisitExecution} />
        <SingleDonutCard data={leadEngagement} />
      </div>
    </div>
  );
};

export default ReportDonutCards;

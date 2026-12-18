import { AlertCircle, Calendar, Clock } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { cn } from '@/lib/utils';
import type {
  FollowUpChartRow,
  FollowUpSummaryCard,
} from '@/features/presales/types/presalesReports.types';

interface ReportFollowUpsCardProps {
  chartRows: FollowUpChartRow[];
  summaries: FollowUpSummaryCard[];
}

const SUMMARY_STYLES: Record<
  FollowUpSummaryCard['tone'],
  { wrap: string; icon: typeof Clock; iconClass: string; textClass: string }
> = {
  red: {
    wrap: 'bg-[#FFF1F2] border-[#FFE4E6]',
    icon: AlertCircle,
    iconClass: 'text-red-500',
    textClass: 'text-red-600',
  },
  amber: {
    wrap: 'bg-[#FFFBEB] border-[#FEF3C7]',
    icon: Clock,
    iconClass: 'text-amber-500',
    textClass: 'text-amber-600',
  },
  blue: {
    wrap: 'bg-[#F0F9FF] border-[#E0F2FE]',
    icon: Calendar,
    iconClass: 'text-sky-500',
    textClass: 'text-sky-600',
  },
};

const FollowUpTooltip = ({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: FollowUpChartRow }>;
}) => {
  if (!active || !payload?.length) return null;
  const row = payload[0].payload;

  return (
    <div className="rounded-xl bg-white px-3 py-2 shadow-lg border border-gray-100 text-[11px] font-bold text-[#1E142D]">
      <p>{row.label}</p>
      <p className="text-gray-500 font-semibold">value: {row.displayValue}</p>
    </div>
  );
};

const ReportFollowUpsCard = ({
  chartRows,
  summaries,
}: ReportFollowUpsCardProps) => {
  return (
    <div className="md:bg-[#FDF0F0]/80 md:rounded-2xl md:p-3.5 md:border md:border-[#F8DCDC]">
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-2xs space-y-4">
        <h2 className="text-sm font-bold text-[#1E142D]">
          Follow-Ups Performance
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="hidden md:block lg:col-span-6 h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartRows}
                layout="vertical"
                margin={{ top: 8, right: 16, left: 24, bottom: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis
                  type="number"
                  domain={[0, 2]}
                  ticks={[0, 0.5, 1, 1.5, 2]}
                  tick={{ fontSize: 10, fill: '#64748B' }}
                  axisLine={{ stroke: '#CBD5E1' }}
                />
                <YAxis
                  type="category"
                  dataKey="label"
                  width={118}
                  tick={{ fontSize: 10, fill: '#64748B' }}
                  axisLine={{ stroke: '#CBD5E1' }}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(148, 163, 184, 0.08)' }}
                  content={<FollowUpTooltip />}
                />
                <Bar dataKey="chartValue" barSize={16} radius={[0, 6, 6, 0]}>
                  {chartRows.map((row) => (
                    <Cell key={row.label} fill={row.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="lg:col-span-6 space-y-2.5">
            {summaries.map((item) => {
              const style = SUMMARY_STYLES[item.tone];
              const Icon = style.icon;
              return (
                <div
                  key={item.id}
                  className={cn(
                    'rounded-xl px-4 py-3 border space-y-0.5',
                    style.wrap
                  )}
                >
                  <p
                    className={cn(
                      'text-[11px] font-semibold flex items-center gap-1.5',
                      style.textClass
                    )}
                  >
                    <Icon className={cn('w-3.5 h-3.5', style.iconClass)} />
                    <span>{item.label}</span>
                  </p>
                  <p className="text-lg font-extrabold text-[#1E142D]">
                    {item.value}
                  </p>
                  <p className="text-[10px] font-medium text-gray-500">
                    {item.sublabel}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportFollowUpsCard;

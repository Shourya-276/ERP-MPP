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
import type { FunnelBarItem } from '@/features/presales/types/presalesReports.types';

interface ReportFunnelCardProps {
  items: FunnelBarItem[];
}

const FunnelTooltip = ({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: FunnelBarItem }>;
}) => {
  if (!active || !payload?.length) return null;
  const bar = payload[0].payload;

  return (
    <div className="rounded-xl bg-white px-3 py-2 shadow-lg border border-gray-100 text-xs font-bold text-[#1E142D]">
      {bar.label} value: {bar.value}
    </div>
  );
};

const ReportFunnelCard = ({ items }: ReportFunnelCardProps) => {
  return (
    <div className="md:bg-[#E7FAE7]/75 md:rounded-2xl md:p-3.5 md:border md:border-[#CCF5CC]">
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-2xs space-y-3">
        <h2 className="text-sm font-bold text-[#1E142D]">Lead Funnel Overview</h2>

        <div className="w-full h-[220px] sm:h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={items}
              margin={{ top: 10, right: 10, left: -16, bottom: 8 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#F1F5F9"
              />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 10, fill: '#64748B', fontWeight: 500 }}
                axisLine={{ stroke: '#E2E8F0' }}
                tickLine={false}
                interval={0}
              />
              <YAxis
                ticks={[0, 40, 80, 120, 160]}
                domain={[0, 160]}
                tick={{ fontSize: 10, fill: '#64748B' }}
                axisLine={{ stroke: '#E2E8F0' }}
                tickLine={{ stroke: '#E2E8F0' }}
              />
              <Tooltip
                cursor={{ fill: 'rgba(96, 51, 124, 0.05)' }}
                content={<FunnelTooltip />}
              />
              <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={68}>
                {items.map((item) => (
                  <Cell key={item.label} fill={item.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ReportFunnelCard;

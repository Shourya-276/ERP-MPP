import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { cn } from '@/lib/utils';
import { TL_OUTCOME_METRICS } from '../constants/tl.constants';
import type {
  TlOutcomeChartPoint,
  TlOutcomeMetricKey,
  TlQuarterKey,
} from '../types/tl.types';

interface TlOutcomeChartProps {
  selectedMetric: TlOutcomeMetricKey;
  onSelectMetric: (metric: TlOutcomeMetricKey) => void;
  selectedQuarter: TlQuarterKey;
  onSelectQuarter: (quarter: TlQuarterKey) => void;
  data: TlOutcomeChartPoint[];
}

const QUARTERS: TlQuarterKey[] = ['All', 'Q1', 'Q2', 'Q3', 'Q4'];

const SOURCE_SERIES = [
  { key: 'Marketing', label: 'Marketing', color: '#FFCC75' },
  { key: 'PreSales', label: 'Pre-Sales', color: '#FD7474' },
  { key: 'Referral', label: 'Referral', color: '#6EE7B7' },
  { key: 'ChannelPartner', label: 'Channel Partner', color: '#C4B5FD' },
  { key: 'DeveloperReference', label: 'Developer Reference', color: '#93C5FD' },
] as const;

const TlOutcomeChart = ({
  selectedMetric,
  onSelectMetric,
  selectedQuarter,
  onSelectQuarter,
  data,
}: TlOutcomeChartProps) => {
  return (
    <div className="rounded-3xl p-3 bg-[#E0F2FE]/70 border border-[#BAE6FD]/60">
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-bold text-[#1E142D]">
            Outcome tracking based on Source
          </h3>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {QUARTERS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => onSelectQuarter(q)}
                className={cn(
                  'h-7 px-3 rounded-full text-xs font-semibold border transition-colors shrink-0',
                  selectedQuarter === q
                    ? 'bg-[#FFF5CC] border-[#FDE047] text-[#1E142D]'
                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                )}
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-5 items-stretch">
          {/* Interactive Metric List */}
          <div className="divide-y divide-gray-100 border border-gray-100 rounded-xl overflow-hidden">
            {TL_OUTCOME_METRICS.map((item) => {
              const isSelected = selectedMetric === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onSelectMetric(item.key)}
                  className={cn(
                    'w-full px-3.5 py-3 flex items-center justify-between gap-3 text-left transition-colors',
                    isSelected ? 'bg-[#FFF9E2]' : 'bg-white hover:bg-gray-50'
                  )}
                >
                  <span className="text-xs sm:text-sm font-bold text-[#1E142D]">
                    {item.label}
                  </span>
                  <div className="text-right">
                    <p className="text-xs font-semibold text-gray-800">{item.valueText}</p>
                    <p className="text-[10px] text-gray-400">{item.sublabel}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Grouped Source Bar Chart */}
          <div className="flex flex-col justify-between min-w-0">
            <div className="flex items-center justify-end flex-wrap gap-3 mb-2 text-[11px] font-medium text-gray-600">
              {SOURCE_SERIES.map((src) => (
                <span key={src.key} className="inline-flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: src.color }}
                  />
                  {src.label}
                </span>
              ))}
            </div>

            <div className="h-60 sm:h-64 w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #E2E8F0',
                      fontSize: '12px',
                    }}
                  />
                  {SOURCE_SERIES.map((src) => (
                    <Bar
                      key={src.key}
                      dataKey={src.key}
                      name={src.label}
                      fill={src.color}
                      radius={[4, 4, 0, 0]}
                    />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TlOutcomeChart;

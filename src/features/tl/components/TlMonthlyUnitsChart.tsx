import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { TL_MONTHLY_UNITS_SOLD } from '../constants/tlProject.constants';

const TlMonthlyUnitsChart = () => {
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 border border-gray-100 shadow-2xs space-y-4">
      <h3 className="text-base font-bold text-[#1E142D]">Monthly Units Sold</h3>

      <div className="h-64 sm:h-72 w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={TL_MONTHLY_UNITS_SOLD} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: '#64748B' }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              domain={[0, 340]}
              ticks={[0, 85, 170, 255, 340]}
              tick={{ fontSize: 11, fill: '#64748B' }}
            />
            <Tooltip
              cursor={{ fill: '#F8FAFC' }}
              contentStyle={{
                borderRadius: '12px',
                border: '1px solid #E2E8F0',
                fontSize: '12px',
              }}
            />
            <Bar
              dataKey="units"
              name="Units Sold"
              fill="#93C5FD"
              radius={[6, 6, 0, 0]}
              maxBarSize={38}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TlMonthlyUnitsChart;

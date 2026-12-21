import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Button } from '@/components/ui/button';

const data = [
  { month: 'Jan', Marketing: 255, PreSales: 150, Referral: 85, ChannelPartner: 120, DeveloperReference: 60 },
  { month: 'Feb', Marketing: 200, PreSales: 120, Referral: 70, ChannelPartner: 90, DeveloperReference: 50 },
  { month: 'Mar', Marketing: 180, PreSales: 140, Referral: 90, ChannelPartner: 110, DeveloperReference: 70 },
  { month: 'Apr', Marketing: 220, PreSales: 160, Referral: 100, ChannelPartner: 130, DeveloperReference: 80 },
  { month: 'May', Marketing: 240, PreSales: 180, Referral: 95, ChannelPartner: 115, DeveloperReference: 65 },
  { month: 'Jun', Marketing: 260, PreSales: 170, Referral: 110, ChannelPartner: 140, DeveloperReference: 90 },
];

const metrics = [
  { label: 'Visits', value: '31 visits', sublabel: 'Total customer interactions' },
  { label: 'Revisits', value: '20 revisits', sublabel: 'Repeat visit interactions' },
  { label: 'Bookings Done', value: '65 bookings done', sublabel: 'Total confirmed bookings' },
  { label: 'Registration', value: '3 Registration Done', sublabel: 'Bookings withdrawn' },
  { label: 'Cancelled', value: '3 bookings cancelled', sublabel: 'Bookings withdrawn' },
];

const OutcomeTrackingChart: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-3 sm:p-4 md:p-5 border">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-4">
        <h3 className="text-sm font-bold text-gray-900">Outcome Tracking</h3>
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
          {['All', 'Q1', 'Q2', 'Q3', 'Q4'].map((q, i) => (
            <Button
              key={q}
              variant="ghost"
              size="sm"
              className={`h-7 px-2.5 text-xs rounded-full border border-gray-200 shrink-0 ${
                i === 0
                  ? 'bg-[#FFF7CE] text-black font-semibold hover:bg-[#FFF7CE]'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {q}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 md:gap-6">
        {/* Metrics */}
        <div className="w-full md:w-48 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-1 gap-2 border-b md:border-b-0 pb-3 md:pb-0 border-gray-100">
          {metrics.map((metric) => (
            <div key={metric.label} className="py-1.5 md:py-2 border-b md:border-b border-gray-100/50">
              <p className="text-xs md:text-sm font-semibold text-gray-900">{metric.label}</p>
              <p className="text-[11px] md:text-xs font-bold text-purple-700">{metric.value}</p>
              <p className="text-[10px] md:text-xs text-muted-foreground opacity-70 hidden sm:block">{metric.sublabel}</p>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="flex-1 h-60 sm:h-64 md:h-72 min-w-0">
          <div className="flex items-center gap-2.5 md:gap-4 mb-3 text-[10px] sm:text-xs flex-wrap">
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#93C5FD]"></span>
              Marketing
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#C4B5FD]"></span>
              Pre-Sales
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#6EE7B7]"></span>
              Referral
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#FD7474]"></span>
              Channel Partner
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#FFCC75]"></span>
              Developer Reference
            </div>
          </div>
          <ResponsiveContainer width="100%" height="90%">
            <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="Marketing" fill="#93C5FD" radius={[4, 4, 0, 0]} />
              <Bar dataKey="PreSales" fill="#C4B5FD" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Referral" fill="#6EE7B7" radius={[4, 4, 0, 0]} />
              <Bar dataKey="ChannelPartner" fill="#FD7474" radius={[4, 4, 0, 0]} />
              <Bar dataKey="DeveloperReference" fill="#FFCC75" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default OutcomeTrackingChart;

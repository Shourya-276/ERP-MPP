import React from 'react';
import { cn } from '@/lib/utils';
import {
  Clock,
  ChevronRight,
  Calendar,
  Target,
  RotateCcw,
} from 'lucide-react';
import PerformanceDateFilter from '@/components/dashboard/sales/PerformanceDateFilter';
import { configData, bookingSourceData, projectData } from './incentiveData';
import { DonutChart, HBar } from './IncentiveCharts';

const PerformanceAnalyticsTab: React.FC<{ activeQ: string; setActiveQ: (q: string) => void }> = ({ activeQ, setActiveQ }) => {
  return (
    <div className="space-y-6">
      {/* Top Header Control Bar */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#60337C] tracking-tight">Performance Analytics</h2>

        <div className="flex items-center gap-3">
          {/* All Projects Select Pill */}
          <div className="relative">
            <select className="appearance-none bg-white border border-gray-200/80 rounded-full px-5 py-2 pr-9 text-xs sm:text-sm font-extrabold text-[#60337C] shadow-2xs focus:outline-none focus:ring-2 focus:ring-purple-200 cursor-pointer">
              <option>All Projects</option>
              <option>Vighnaharta Aaradhya</option>
              <option>Vighnaharta Enclave</option>
              <option>Swastik Platinum</option>
            </select>
            <ChevronRight className="absolute right-3.5 top-1/2 -translate-y-1/2 rotate-90 w-3.5 h-3.5 text-[#60337C] pointer-events-none stroke-[2.5]" />
          </div>

          {/* Unified Quarter Tabs + Calendar Pill Bar */}
          <div className="flex items-center bg-white border border-gray-200/80 rounded-full p-1 shadow-2xs">
            {['Q1', 'Q2', 'Q3', 'Q4'].map(q => (
              <button
                key={q}
                onClick={() => setActiveQ(q)}
                className={cn(
                  'px-4 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer',
                  activeQ === q ? 'bg-[#60337C] text-white shadow-xs' : 'text-[#60337C] hover:bg-purple-50'
                )}
              >
                {q}
              </button>
            ))}
            <PerformanceDateFilter />
          </div>
        </div>
      </div>

      {/* Top 3 Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total Bookings */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-start justify-between">
          <div className="space-y-2">
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-[#60337C] flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-gray-400">Total Bookings (Q1 FY26)</p>
              <h3 className="text-2xl font-black text-[#1a1a1a]">47</h3>
            </div>
            <p className="text-[10px] font-bold text-green-600 flex items-center gap-1">
              <span>↗</span> +23.7% vs Q4 FY25 (38 bookings)
            </p>
          </div>
        </div>

        {/* Avg Booking TAT */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-start justify-between">
          <div className="space-y-2">
            <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-gray-400">Avg Booking TAT</p>
              <h3 className="text-2xl font-black text-[#1a1a1a]">6 days</h3>
            </div>
            <p className="text-[10px] text-gray-400 font-medium">Avg visit → booking (all units)</p>
          </div>
        </div>

        {/* Avg Revisits per Lead */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-start justify-between">
          <div className="space-y-2">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-gray-400">Avg Revisits per Lead</p>
              <h3 className="text-2xl font-black text-[#1a1a1a]">2.4x</h3>
            </div>
            <p className="text-[10px] text-gray-400 font-medium">Before conversion</p>
          </div>
        </div>
      </div>

      {/* Row 1: Configuration Split & Booking Source Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Configuration Split */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4">
          <h3 className="text-sm font-black text-[#1a1a1a]">Configuration Split</h3>
          <div className="flex items-center gap-6">
            <DonutChart data={configData} />
            <div className="flex-1 space-y-2.5">
              {configData.map((d, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                    <span className="font-bold text-gray-700">{d.label}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-black text-gray-900">{d.value}</span>
                    <span className="text-gray-400 font-medium text-[11px]">{d.pct}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Booking Source Split */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4">
          <h3 className="text-sm font-black text-[#1a1a1a]">Booking Source Split</h3>
          <div className="space-y-3 pt-2">
            {bookingSourceData.map((d, i) => (
              <HBar key={i} label={d.label} value={d.value} max={16} color={d.color} />
            ))}
          </div>
          <div className="flex justify-between text-[9px] text-gray-300 font-bold px-16 pt-2">
            <span>0</span>
            <span>4</span>
            <span>8</span>
            <span>12</span>
            <span>16</span>
          </div>
        </div>
      </div>

      {/* Row 2: Quarter Performance Trend & Project-wise Bookings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Quarter Performance Trend */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-[#1a1a1a]">Quarter Performance Trend</h3>
            <span className="text-[10px] font-black text-green-600 bg-green-50 px-2.5 py-1 rounded-full border border-green-100">
              ↗ +23.7% QoQ
            </span>
          </div>

          <div className="flex items-end justify-around h-40 pt-6 px-8">
            {/* Q3 FY25 */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 bg-purple-300 rounded-t-md h-24" />
              <span className="text-[10px] font-bold text-gray-400">Q3 FY25</span>
            </div>
            {/* Q4 FY25 */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 bg-purple-300 rounded-t-md h-28" />
              <span className="text-[10px] font-bold text-gray-400">Q4 FY25</span>
            </div>
            {/* Q1 FY26 */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 bg-[#60337C] rounded-t-md h-36" />
              <span className="text-[10px] font-bold text-gray-800">Q1 FY26</span>
            </div>
          </div>
        </div>

        {/* Project-wise Bookings */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4">
          <h3 className="text-sm font-black text-[#1a1a1a]">Project-wise Bookings</h3>
          <div className="space-y-4 pt-1">
            {projectData.map((p, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-gray-800">{p.name}</span>
                  <span className="font-black text-gray-900">{p.value} <span className="text-gray-400 font-normal">({p.pct}%)</span></span>
                </div>
                <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-2.5 rounded-full" style={{ width: `${p.pct}%`, background: p.color }} />
                </div>
              </div>
            ))}
            <div className="flex justify-between items-center pt-3 border-t border-gray-100 text-xs">
              <span className="font-bold text-gray-400">Total</span>
              <span className="font-black text-[#1a1a1a]">47 bookings</span>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Registration TAT & Booking TAT */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Registration TAT */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-black text-[#1a1a1a]">Registration TAT</h4>
              <p className="text-[10px] text-gray-400">Visit → Registration</p>
            </div>
          </div>
          <div className="flex items-baseline justify-between pt-2">
            <div>
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">AVERAGE</p>
              <p className="text-2xl font-black text-[#1a1a1a]">18 <span className="text-xs font-medium text-gray-400">days</span></p>
            </div>
            <div>
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">FASTEST</p>
              <p className="text-2xl font-black text-green-600">7 <span className="text-xs font-medium text-gray-400">days</span></p>
            </div>
            <div>
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">SLOWEST</p>
              <p className="text-2xl font-black text-red-500">45 <span className="text-xs font-medium text-gray-400">days</span></p>
            </div>
          </div>
        </div>

        {/* Booking TAT */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-black text-[#1a1a1a]">Booking TAT</h4>
              <p className="text-[10px] text-gray-400">Visit → Booking</p>
            </div>
          </div>
          <div className="flex items-baseline justify-between pt-2">
            <div>
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">AVERAGE</p>
              <p className="text-2xl font-black text-[#1a1a1a]">6 <span className="text-xs font-medium text-gray-400">days</span></p>
            </div>
            <div>
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">1ST BOOKING</p>
              <p className="text-2xl font-black text-green-600">4 <span className="text-xs font-medium text-gray-400">days</span></p>
            </div>
            <div>
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">SLOWEST</p>
              <p className="text-2xl font-black text-red-500">21 <span className="text-xs font-medium text-gray-400">days</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Row 4: TAT Breakdown & Avg Revisits by Configuration */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* TAT Breakdown by Configuration */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4">
          <h3 className="text-sm font-black text-[#1a1a1a]">TAT Breakdown by Configuration</h3>
          <div className="flex items-end justify-around h-36 pt-4">
            {[
              { cfg: '1 BHK', bkg: 10 },
              { cfg: '2 BHK', bkg: 14 },
              { cfg: '3 BHK', bkg: 22 },
              { cfg: '4 BHK', bkg: 30 },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <div className="w-8 bg-[#60337C] rounded-t-md" style={{ height: `${(item.bkg / 32) * 110}px` }} />
                <span className="text-[10px] font-bold text-gray-500">{item.cfg}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 text-[10px] font-bold text-gray-400 pt-2 border-t border-gray-50">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-300" />
              <span>Registration TAT</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#60337C]" />
              <span>Booking TAT</span>
            </div>
          </div>
        </div>

        {/* Average Revisits by Configuration */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4">
          <h3 className="text-sm font-black text-[#1a1a1a]">Average Revisits by Configuration</h3>
          <div className="space-y-3.5 pt-1">
            {[
              { label: '1 BHK', val: '1.8x avg revisits', pct: 45, color: '#22C55E' },
              { label: '2 BHK', val: '2.4x avg revisits', pct: 60, color: '#F59E0B' },
              { label: '3 BHK', val: '3.1x avg revisits', pct: 80, color: '#EF4444' },
              { label: '4 BHK', val: '3.8x avg revisits', pct: 95, color: '#DC2626' },
            ].map((r, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-gray-700">{r.label}</span>
                  <span className="font-black" style={{ color: r.color }}>{r.val}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-2 rounded-full" style={{ width: `${r.pct}%`, background: r.color }} />
                </div>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-gray-400 font-medium pt-1">
            Higher revisits correlate with larger configurations. Monitor 3–4 BHK leads closely.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PerformanceAnalyticsTab;

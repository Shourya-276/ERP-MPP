import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import SalesSidebar from '@/components/dashboard/sales/SalesSidebar';
import { cn } from '@/lib/utils';
import {
  Download,
  Lock,
  CheckCircle,
  Clock,
  ChevronRight,
  AlertCircle,
  Calendar,
  TrendingUp,
  BarChart2,
  Target,
  RotateCcw,
  CheckSquare,
  Sparkles,
} from 'lucide-react';
import PerformanceDateFilter from '@/components/dashboard/sales/PerformanceDateFilter';

// ─── Donut Chart for Config Split ─────────────────────────────────────────────
const DonutChart = ({ data }: { data: { label: string; value: number; color: string }[] }) => {
  const total = data.reduce((s, d) => s + d.value, 0);
  let offset = 0;
  const r = 54;
  const circ = 2 * Math.PI * r;
  return (
    <div className="relative w-32 h-32 flex items-center justify-center">
      <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
        {data.map((d, i) => {
          const pct = d.value / total;
          const dash = pct * circ;
          const gap = circ - dash;
          const rot = (offset / total) * 360;
          offset += d.value;
          return (
            <circle
              key={i}
              cx="70"
              cy="70"
              r={r}
              fill="none"
              stroke={d.color}
              strokeWidth="20"
              strokeDasharray={`${dash} ${gap}`}
              strokeDashoffset={- (rot * circ / 360)}
            />
          );
        })}
      </svg>
    </div>
  );
};

// ─── Horizontal Bar Component ────────────────────────────────────────────────
const HBar = ({ label, value, max, color }: { label: string; value: number; max: number; color: string }) => (
  <div className="flex items-center gap-3 text-[11px]">
    <span className="w-16 text-gray-500 font-medium text-right shrink-0">{label}</span>
    <div className="flex-1 bg-gray-100 rounded-full h-2.5 overflow-hidden">
      <div
        className="h-2.5 rounded-full transition-all duration-500"
        style={{ width: `${(value / max) * 100}%`, background: color }}
      />
    </div>
    <span className="w-5 text-gray-700 font-bold text-right shrink-0">{value}</span>
  </div>
);

// ─── Performance Analytics Tab Content ───────────────────────────────────────
const configData = [
  { label: '1 BHK', value: 14, color: '#3B82F6', pct: '30%' },
  { label: '2 BHK', value: 21, color: '#8B5CF6', pct: '45%' },
  { label: '3 BHK', value: 9, color: '#C084FC', pct: '19%' },
  { label: '4 BHK', value: 3, color: '#E9D5FF', pct: '6%' },
];

const bookingSourceData = [
  { label: 'Walk-ins', value: 15, color: '#3B82F6' },
  { label: 'Pre-Sales', value: 12, color: '#8B5CF6' },
  { label: 'Direct', value: 10, color: '#06B6D4' },
  { label: 'CP', value: 13, color: '#EAB308' },
  { label: 'Others', value: 2, color: '#6B7280' },
];

const projectData = [
  { name: 'Vighnaharta Aaradhya', value: 28, pct: 60, color: '#4A1D59' },
  { name: 'Vighnaharta Enclave', value: 12, pct: 26, color: '#7C3AED' },
  { name: 'Swastik Platinum', value: 7, pct: 15, color: '#A78BFA' },
];

const PerformanceAnalytics: React.FC<{ activeQ: string; setActiveQ: (q: string) => void }> = ({ activeQ, setActiveQ }) => {
  return (
    <div className="space-y-6">
      {/* Top Header Control Bar */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#371D45] tracking-tight">Performance Analytics</h2>

        <div className="flex items-center gap-3">
          {/* All Projects Select Pill */}
          <div className="relative">
            <select className="appearance-none bg-white border border-gray-200/80 rounded-full px-5 py-2 pr-9 text-xs sm:text-sm font-extrabold text-[#371D45] shadow-2xs focus:outline-none focus:ring-2 focus:ring-purple-200 cursor-pointer">
              <option>All Projects</option>
              <option>Vighnaharta Aaradhya</option>
              <option>Vighnaharta Enclave</option>
              <option>Swastik Platinum</option>
            </select>
            <ChevronRight className="absolute right-3.5 top-1/2 -translate-y-1/2 rotate-90 w-3.5 h-3.5 text-[#371D45] pointer-events-none stroke-[2.5]" />
          </div>

          {/* Unified Quarter Tabs + Calendar Pill Bar */}
          <div className="flex items-center bg-white border border-gray-200/80 rounded-full p-1 shadow-2xs">
            {['Q1', 'Q2', 'Q3', 'Q4'].map(q => (
              <button
                key={q}
                onClick={() => setActiveQ(q)}
                className={cn(
                  'px-4 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer',
                  activeQ === q ? 'bg-[#371D45] text-white shadow-xs' : 'text-[#371D45] hover:bg-purple-50'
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
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-[#4A1D59] flex items-center justify-center">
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
              <div className="w-12 bg-[#4A1D59] rounded-t-md h-36" />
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
                <div className="w-8 bg-[#4A1D59] rounded-t-md" style={{ height: `${(item.bkg / 32) * 110}px` }} />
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
              <span className="w-2.5 h-2.5 rounded-full bg-[#4A1D59]" />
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

// ─── My Incentives Tab Content ───────────────────────────────────────────────

interface CycleRow {
  sr: number;
  clientName: string;
  project: string;
  config: string;
  bookingDate: string;
  registrationDate: string;
  payoutDate: string;
  status: 'Unlocked' | 'Locked';
  payoutPending?: boolean;
}

const currentCycleData: CycleRow[] = [
  { sr: 1, clientName: 'Rajesh Sharma', project: 'Vighnaharta Aaradhya', config: '2 BHK', bookingDate: 'Jan 15, 2026', registrationDate: 'Feb 10, 2026', payoutDate: 'Aug 10, 2026', status: 'Unlocked', payoutPending: true },
  { sr: 2, clientName: 'Priya Mehta', project: 'Vighnaharta Heights', config: '3 BHK', bookingDate: 'Jan 27, 2026', registrationDate: 'Feb 28, 2026', payoutDate: 'Aug 28, 2026', status: 'Unlocked', payoutPending: true },
  { sr: 3, clientName: 'Amit Patel', project: 'Vighnaharta Enclave', config: '1 BHK', bookingDate: 'Feb 8, 2026', registrationDate: 'Mar 18, 2026', payoutDate: 'Sep 18, 2026', status: 'Unlocked', payoutPending: true },
  { sr: 4, clientName: 'Sunita Joshi', project: 'Vighnaharta Aaradhya', config: '2 BHK', bookingDate: 'Feb 19, 2026', registrationDate: 'Apr 2, 2026', payoutDate: 'Oct 2, 2026', status: 'Unlocked', payoutPending: true },
  { sr: 5, clientName: 'Deepak Rao', project: 'Vighnaharta Enclave', config: '2 BHK', bookingDate: 'Mar 3, 2026', registrationDate: '—', payoutDate: '—', status: 'Locked' },
  { sr: 6, clientName: 'Anita Singh', project: 'Vighnaharta Heights', config: '3 BHK', bookingDate: 'Mar 15, 2026', registrationDate: '—', payoutDate: '—', status: 'Locked' },
];

const receivedIncentivesList = [
  { month: 'May 2025', project: 'Vighnaharta Aaradhya', config: '1 BHK', amount: '₹18,000', reg: 'Registered Nov 2024 • Paid May 2025' },
  { month: 'April 2025', project: 'Vighnaharta Enclave', config: '1 BHK', amount: '₹23,500', reg: 'Registered Oct 2024 • Paid Apr 2025' },
  { month: 'March 2025', project: 'Vighnaharta Heights', config: '2 BHK', amount: '₹42,000', reg: 'Registered Sep 2024 • Paid Mar 2025' },
  { month: 'February 2025', project: 'Vighnaharta Aaradhya', config: '1 BHK', amount: '₹28,000', reg: 'Registered Aug 2024 • Paid Feb 2025' },
  { month: 'January 2025', project: 'Vighnaharta Enclave', config: '2 BHK', amount: '₹35,000', reg: 'Registered Jul 2024 • Paid Jan 2025' },
  { month: 'December 2024', project: 'Vighnaharta Aaradhya', config: '3 BHK', amount: '₹31,000', reg: 'Registered Jun 2024 • Paid Dec 2024' },
  { month: 'October 2024', project: 'Vighnaharta Heights', config: '1 BHK', amount: '₹48,000', reg: 'Registered Apr 2024 • Paid Oct 2024' },
  { month: 'September 2024', project: 'Vighnaharta Enclave', config: '1 BHK', amount: '₹22,000', reg: 'Registered Mar 2024 • Paid Sep 2024' },
];

const upcomingReceivablesList = [
  { project: 'Vighnaharta Aaradhya', config: '2 BHK', expected: 'Expected Aug 10, 2026', status: 'Unlocked', payoutPending: true, amount: '₹22,000' },
  { project: 'Vighnaharta Enclave', config: '2 BHK', expected: 'Expected Sep 18, 2026', status: 'Unlocked', payoutPending: true, amount: '₹45,000' },
  { project: 'Vighnaharta Aaradhya', config: '2 BHK', expected: 'Expected Sep 18, 2026', status: 'Unlocked', payoutPending: true, amount: '₹15,500' },
  { project: 'Vighnaharta Heights', config: '1 BHK', expected: 'Expected TBD', status: 'Locked', amount: '₹28,000' },
  { project: 'Vighnaharta Enclave', config: '2 BHK', expected: 'Expected TBD', status: 'Locked', amount: '₹47,500' },
];

const MyIncentivesTab: React.FC = () => {
  const [upcomingFilter, setUpcomingFilter] = useState<'All' | 'Locked' | 'Unlocked'>('All');

  const filteredUpcoming = upcomingReceivablesList.filter(item => {
    if (upcomingFilter === 'All') return true;
    return item.status === upcomingFilter;
  });

  return (
    <div className="space-y-6">
      {/* Top Header & Download Action */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-[#1a1a1a]">My Incentives</h2>
        <button className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 text-xs font-black text-[#4A1D59] shadow-sm hover:bg-purple-50/50 transition">
          <Download className="w-3.5 h-3.5" />
          Download as PDF
        </button>
      </div>

      {/* Top 3 Summary Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Unlocked & Paid */}
        <div className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-emerald-800 uppercase tracking-wider">UNLOCKED &amp; PAID (RECEIVED)</p>
            <h3 className="text-2xl font-black text-[#1a1a1a]">₹2,85,000</h3>
            <p className="text-[10px] font-bold text-emerald-700">Incentives earned</p>
            <p className="text-[10px] text-gray-400 font-medium">Last paid: January 2026</p>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-200">
            <CheckCircle className="w-6 h-6" />
          </div>
        </div>

        {/* Unlocked & Unpaid */}
        <div className="bg-purple-50/60 border border-purple-100 rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-purple-800 uppercase tracking-wider">UNLOCKED &amp; UNPAID (RECEIVABLE)</p>
            <h3 className="text-2xl font-black text-[#1a1a1a]">₹1,68,000</h3>
            <p className="text-[10px] font-bold text-purple-700">Registrations complete • Payout pending</p>
            <p className="text-[10px] text-gray-400 font-medium">Next payout: Mar 15, 2026</p>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-[#4A1D59] text-white flex items-center justify-center shadow-md shadow-purple-200">
            <Lock className="w-5 h-5" />
          </div>
        </div>

        {/* Locked */}
        <div className="bg-amber-50/60 border border-amber-100 rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-amber-800 uppercase tracking-wider">LOCKED (POTENTIAL RECEIVABLE)</p>
            <h3 className="text-2xl font-black text-[#1a1a1a]">₹92,500</h3>
            <p className="text-[10px] font-bold text-amber-700">Target not yet fully met</p>
            <p className="text-[10px] text-gray-400 font-medium">Current cycle ends: Jun 30, 2026</p>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-md shadow-amber-200">
            <Lock className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Current Cycle Box */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-base font-black text-[#1a1a1a]">Current Cycle</h3>
              <p className="text-[11px] text-gray-400 font-medium">Jan 2026 – Jun 2026</p>
            </div>
            <span className="text-[10px] font-bold text-gray-400 flex items-center gap-1">
              <Lock className="w-3 h-3" /> 2 pending registration
            </span>
          </div>

          {/* Booking Target Progress */}
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold text-gray-600">Booking Target: 6 units</p>
            <div className="h-3 bg-purple-100 rounded-full overflow-hidden">
              <div className="h-3 bg-[#4A1D59] rounded-full" style={{ width: '66%' }} />
            </div>
            <div className="flex items-center justify-between text-[11px] font-bold">
              <span className="text-purple-700">Registered: 4</span>
              <span className="text-amber-600">Pending Registration: 2</span>
            </div>
          </div>

          {/* Banner notification */}
          <div className="bg-amber-50 border border-amber-200/80 rounded-xl p-3 flex items-center gap-2.5 text-xs font-bold text-amber-800">
            <Lock className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Incentive unlocks when all 6 units are registered</span>
          </div>

          {/* Current Cycle Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="text-[9px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">
                  <th className="pb-3 pr-4">SR.</th>
                  <th className="pb-3 px-4">CLIENT NAME</th>
                  <th className="pb-3 px-4">PROJECT</th>
                  <th className="pb-3 px-4">CONFIG</th>
                  <th className="pb-3 px-4">BOOKING DATE</th>
                  <th className="pb-3 px-4">REGISTRATION DATE</th>
                  <th className="pb-3 px-4">PAYOUT DATE</th>
                  <th className="pb-3 pl-4">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {currentCycleData.map(row => (
                  <tr key={row.sr} className="hover:bg-gray-50/50 transition">
                    <td className="py-3.5 pr-4 text-gray-400 font-bold">{row.sr}</td>
                    <td className="py-3.5 px-4 font-black text-[#1a1a1a]">{row.clientName}</td>
                    <td className="py-3.5 px-4 font-medium text-gray-600">{row.project}</td>
                    <td className="py-3.5 px-4 font-bold text-gray-700">{row.config}</td>
                    <td className="py-3.5 px-4 text-gray-500">{row.bookingDate}</td>
                    <td className="py-3.5 px-4 text-gray-500">{row.registrationDate}</td>
                    <td className="py-3.5 px-4 text-gray-500">{row.payoutDate}</td>
                    <td className="py-3.5 pl-4">
                      {row.status === 'Unlocked' ? (
                        <div className="inline-flex flex-col gap-1">
                          <span className="inline-flex items-center gap-1 bg-purple-100 text-purple-700 px-2.5 py-0.5 rounded-full text-[10px] font-black">
                            <Lock className="w-2.5 h-2.5" /> Unlocked
                          </span>
                          {row.payoutPending && (
                            <span className="text-[9px] text-purple-600 font-bold text-center">⏳ Awaiting Payout</span>
                          )}
                        </div>
                      ) : (
                        <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-700 px-2.5 py-0.5 rounded-full text-[10px] font-black">
                          <Lock className="w-2.5 h-2.5" /> Locked
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pt-2 flex justify-between items-center text-xs">
            <span className="text-[10px] text-red-500 font-medium italic">* Final amount may vary until all registrations are complete.</span>
            <span className="font-black text-[#4A1D59]">Total Incentive for this cycle: ₹92,500</span>
          </div>
        </div>
      </div>

      {/* Bottom 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Received Incentives */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h3 className="text-sm font-black text-[#1a1a1a]">Received Incentives</h3>
              <p className="text-[10px] text-gray-400">Unlocked • Paid</p>
            </div>
            <button className="text-[11px] font-black text-[#4A1D59] hover:underline">See All</button>
          </div>

          <div className="space-y-4">
            {receivedIncentivesList.map((item, i) => (
              <div key={i} className="flex items-start justify-between border-b border-gray-50 pb-3 last:border-0 last:pb-0">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-[#1a1a1a]">{item.month}</h4>
                    <p className="text-[10px] text-gray-500 font-medium">{item.project} <span className="bg-purple-100 text-purple-700 px-1.5 py-0.2 rounded text-[9px] font-bold ml-1">{item.config}</span></p>
                    <p className="text-[9px] text-gray-400 mt-0.5">{item.reg}</p>
                  </div>
                </div>
                <span className="text-xs font-black text-emerald-600">{item.amount}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Receivables */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h3 className="text-sm font-black text-[#1a1a1a]">Upcoming Receivables</h3>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 bg-gray-50 border border-gray-200 rounded-lg p-0.5 text-[10px] font-bold">
                {(['All', 'Locked', 'Unlocked'] as const).map(f => (
                  <button
                    key={f}
                    onClick={() => setUpcomingFilter(f)}
                    className={cn(
                      'px-2.5 py-1 rounded-md transition-all',
                      upcomingFilter === f ? 'bg-[#4A1D59] text-white shadow-sm' : 'text-gray-500 hover:text-gray-800'
                    )}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <button className="text-[11px] font-black text-[#4A1D59] hover:underline">See All</button>
            </div>
          </div>

          <div className="space-y-4">
            {filteredUpcoming.map((item, i) => (
              <div key={i} className="flex items-start justify-between border-b border-gray-50 pb-3 last:border-0 last:pb-0">
                <div className="space-y-1">
                  <h4 className="text-xs font-black text-[#1a1a1a]">{item.project}</h4>
                  <div className="flex items-center gap-2">
                    <span className="bg-purple-100 text-purple-700 px-1.5 py-0.2 rounded text-[9px] font-bold">{item.config}</span>
                    <span className="text-[10px] text-gray-400 font-medium">{item.expected}</span>
                  </div>
                  <div className="flex items-center gap-1.5 pt-0.5">
                    {item.status === 'Unlocked' ? (
                      <span className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded-md text-[9px] font-black flex items-center gap-1">
                        <Lock className="w-2.5 h-2.5" /> Unlocked
                      </span>
                    ) : (
                      <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded-md text-[9px] font-black flex items-center gap-1">
                        <Lock className="w-2.5 h-2.5" /> Locked
                      </span>
                    )}
                    {item.payoutPending && (
                      <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded-md text-[9px] font-black">
                        ⏳ Awaiting Payout
                      </span>
                    )}
                  </div>
                </div>
                <span className="text-xs font-black text-[#1a1a1a]">{item.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Main Incentive Page Component ───────────────────────────────────────────

const IncentivePage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState<'analytics' | 'incentives'>('analytics');
  const [activeQ, setActiveQ] = useState('Q1');

  if (!isAuthenticated) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-slate-50/60">
      <DashboardHeader />

      <div className="flex h-[calc(100vh-64px)] overflow-hidden">
        <SalesSidebar />

        <main className="flex-1 overflow-y-auto scroll-smooth no-scrollbar megaplex-scrollbar">
          {/* Top Header Navigation & Breadcrumb Container */}
          <div className="bg-white">
            {/* Breadcrumb */}
            <div className="px-6 pt-4 pb-3 flex items-center gap-1.5 text-xs font-medium text-gray-500">
              <span>Team</span>
              <span className="text-gray-300 font-bold">&gt;</span>
              <span>My Performance</span>
              <span className="text-gray-300 font-bold">&gt;</span>
              <span className="text-[#371D45] font-extrabold">
                {activeTab === 'analytics' ? 'Performance Analytics' : 'My Incentives'}
              </span>
            </div>

            {/* Lavender Tab Banner Bar covering full width */}
            <div className="w-full bg-[#EDE3F5] px-6 py-2 flex items-center gap-4">
              <button
                onClick={() => setActiveTab('analytics')}
                className={cn(
                  'px-6 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer',
                  activeTab === 'analytics'
                    ? 'bg-[#371D45] text-white shadow-xs'
                    : 'text-[#371D45] hover:text-purple-950 font-extrabold'
                )}
              >
                Performance Analytics
              </button>
              <button
                onClick={() => setActiveTab('incentives')}
                className={cn(
                  'px-6 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer',
                  activeTab === 'incentives'
                    ? 'bg-[#371D45] text-white shadow-xs'
                    : 'text-[#371D45] hover:text-purple-950 font-extrabold'
                )}
              >
                My Incentives
              </button>
            </div>
          </div>

          {/* Main Tab Content View */}
          <div className="p-6">
            {activeTab === 'analytics' ? (
              <PerformanceAnalytics activeQ={activeQ} setActiveQ={setActiveQ} />
            ) : (
              <MyIncentivesTab />
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default IncentivePage;

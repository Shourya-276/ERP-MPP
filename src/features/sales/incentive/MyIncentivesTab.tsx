import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import {
  Download,
  Lock,
  CheckCircle,
} from 'lucide-react';
import {
  currentCycleData,
  receivedIncentivesList,
  upcomingReceivablesList,
} from './incentiveData';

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
        <button className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 text-xs font-black text-[#60337C] shadow-sm hover:bg-purple-50/50 transition">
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
          <div className="w-11 h-11 rounded-2xl bg-[#60337C] text-white flex items-center justify-center shadow-md shadow-purple-200">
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
              <div className="h-3 bg-[#60337C] rounded-full" style={{ width: '66%' }} />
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
            <span className="font-black text-[#60337C]">Total Incentive for this cycle: ₹92,500</span>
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
            <button className="text-[11px] font-black text-[#60337C] hover:underline">See All</button>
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
                      upcomingFilter === f ? 'bg-[#60337C] text-white shadow-sm' : 'text-gray-500 hover:text-gray-800'
                    )}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <button className="text-[11px] font-black text-[#60337C] hover:underline">See All</button>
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

export default MyIncentivesTab;

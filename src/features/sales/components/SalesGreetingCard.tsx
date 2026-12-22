import React from 'react';
import { AlertCircle, Bell, Building2 } from 'lucide-react';

const SalesGreetingCard: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 w-full">
      {/* Sales Hero Card */}
      <div
        className="rounded-[24px] p-4 flex flex-col justify-between relative overflow-hidden shadow-2xs min-h-[104px]"
        style={{
          background: 'linear-gradient(135deg, #F5EEFF 0%, #EBE0FF 100%)',
          border: '1px solid #E4D5FF',
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl bg-[#412B63] flex items-center justify-center shadow-2xs">
              <Building2 className="w-4 h-4 text-white" />
            </div>
            <span className="text-xs font-black text-[#3C1A4B]">Sales Hero</span>
          </div>
          <div className="w-9 h-9 rounded-full bg-white border border-purple-100 shadow-2xs shrink-0" />
        </div>

        <div className="mt-1">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="text-xs sm:text-sm font-extrabold text-[#2D123A]">
              Rahul Joshi
            </span>
            <span className="text-[10px] sm:text-[11px] text-gray-500 font-medium">
              (Swastik Legacy)
            </span>
          </div>
          <p className="text-[11px] sm:text-xs font-extrabold text-[#7C3AED] mt-0.5">
            12 bookings this month
          </p>
        </div>
      </div>

      {/* Immediate Updates Card */}
      <div
        className="rounded-[24px] p-4 flex flex-col justify-between relative overflow-hidden shadow-2xs min-h-[104px]"
        style={{
          background: 'linear-gradient(135deg, #FFF7D7 0%, #FFEFAC 100%)',
          border: '1px solid #FFE89C',
        }}
      >
        <div className="flex items-center gap-2 mb-1.5">
          <div className="w-7 h-7 rounded-xl bg-[#D97706] flex items-center justify-center shadow-2xs">
            <Bell className="w-4 h-4 text-white" />
          </div>
          <span className="text-xs font-black text-[#78350F]">
            Immediate Updates
          </span>
        </div>

        <div className="bg-[#FFFDF4] rounded-2xl p-2.5 border border-amber-200/60 shadow-2xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 stroke-[2.2]" />
            <div className="flex flex-col">
              <span className="text-[11px] sm:text-xs font-extrabold text-[#6B3705] leading-tight">
                Team meeting in 20 mins
              </span>
              <span className="text-[9px] sm:text-[10px] font-bold text-amber-800/60">
                3:00 PM
              </span>
            </div>
          </div>
          <span className="w-2 h-2 rounded-full bg-red-500 shrink-0 animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default SalesGreetingCard;

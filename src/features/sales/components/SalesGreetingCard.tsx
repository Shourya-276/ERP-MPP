import React from 'react';
import saraIllustration from '@/assets/sara-illustration.png';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Building2, Bell, AlertCircle } from 'lucide-react';

const SalesGreetingCard: React.FC = () => {
  return (
    <div className="flex flex-col md:flex-row gap-3.5 h-auto md:h-[225px] w-full">
      {/* Welcome Back Main Card (Expanded width) */}
      <div
        className="relative rounded-[28px] sm:rounded-[32px] p-5 sm:p-6 lg:p-7 overflow-hidden w-full md:flex-1 flex flex-col justify-between min-h-[160px] md:min-h-0 border shadow-xs"
        style={{
          background: 'linear-gradient(135deg, #FFFDE4 0%, #FFF5CD 45%, #FFE785 100%)',
          borderColor: 'rgba(255, 235, 145, 0.8)',
          boxShadow: '0px 8px 18px -8px rgba(255, 230, 128, 0.35)'
        }}
      >
        <div className="relative z-10 max-w-[70%] sm:max-w-[65%] lg:max-w-[62%] h-full flex flex-col justify-center">
          {/* Welcome Back Pill */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFFDF4] border border-[#FDE68A] w-fit mb-2.5 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#D97706] stroke-[2.5]" />
            <span className="text-xs font-bold text-[#804000]">Welcome Back</span>
          </div>

          {/* Heading */}
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#3C1A4B] mb-2 tracking-tight leading-tight">
            Good Morning, Sara!
          </h1>

          {/* Leads & Notifications Info */}
          <div className="flex items-center flex-wrap gap-1.5 mb-2.5 text-xs sm:text-sm text-[#4A3B52] font-semibold">
            <span>You have</span>
            <Badge className="bg-[#412B63] hover:bg-[#342250] text-white text-xs px-3.5 py-1 rounded-full font-bold border-0 shadow-2xs">
              7 new leads
            </Badge>
            <span>and</span>
            <Badge className="bg-[#412B63] hover:bg-[#342250] text-white text-xs px-3.5 py-1 rounded-full font-bold border-0 shadow-2xs">
              5 notifications
            </Badge>
          </div>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm font-bold text-[#6B5A75]">Let's get started!</p>
        </div>

        {/* Sara Illustration */}
        <img
          src={saraIllustration}
          alt="Sara"
          className="absolute right-2 sm:right-6 md:right-8 -bottom-1 sm:-bottom-2 h-[170px] sm:h-[200px] md:h-[235px] object-contain pointer-events-none drop-shadow-md z-0"
        />
      </div>

      {/* Stacked Side Cards */}
      <div className="w-full md:w-[230px] lg:w-[240px] shrink-0 flex flex-col sm:flex-row md:flex-col gap-3">
        {/* Sales Hero Card */}
        <div 
          className="flex-1 rounded-[24px] p-3.5 flex flex-col justify-between relative overflow-hidden shadow-2xs min-h-[100px]"
          style={{
            background: 'linear-gradient(135deg, #F5EEFF 0%, #EBE0FF 100%)',
            border: '1px solid #E4D5FF'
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
              <span className="text-xs sm:text-sm font-extrabold text-[#2D123A]">Rahul Joshi</span>
              <span className="text-[10px] sm:text-[11px] text-gray-500 font-medium">(Swastik Legacy)</span>
            </div>
            <p className="text-[11px] sm:text-xs font-extrabold text-[#7C3AED] mt-0.5">
              12 bookings this month
            </p>
          </div>
        </div>

        {/* Immediate Updates Card */}
        <div 
          className="flex-1 rounded-[24px] p-3.5 flex flex-col justify-between relative overflow-hidden shadow-2xs min-h-[100px]"
          style={{
            background: 'linear-gradient(135deg, #FFF7D7 0%, #FFEFAC 100%)',
            border: '1px solid #FFE89C'
          }}
        >
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-7 h-7 rounded-xl bg-[#D97706] flex items-center justify-center shadow-2xs">
              <Bell className="w-4 h-4 text-white" />
            </div>
            <span className="text-xs font-black text-[#78350F]">Immediate Updates</span>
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
            <span className="w-2 h-2 rounded-full bg-red-500 shrink-0 animate-pulse"></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesGreetingCard;

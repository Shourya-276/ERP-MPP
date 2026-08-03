import React from 'react';
import saraIllustration from '@/assets/sara-illustration.png';
import { Badge } from '@/components/ui/badge';
import { Award, Bell, Clock, Sparkles } from 'lucide-react';

const SalesGreetingCard: React.FC = () => {
  return (
    <div className="flex gap-3.5 h-[235px]">
      {/* Welcome Back Main Card (Expanded width) */}
      <div
        className="relative rounded-3xl p-4.5 lg:p-5 overflow-hidden flex-1 flex flex-col justify-between"
        style={{
          background: 'linear-gradient(135deg, #FFFEE4 0%, #FFF5D0 40%, #FFE680 100%)',
          borderTop: '1px solid rgba(255, 240, 133, 0.8)',
          boxShadow: '0px 6px 14px -6px rgba(255, 230, 128, 0.35)'
        }}
      >
        <div className="relative z-10 max-w-[62%] h-full flex flex-col justify-center">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/75 backdrop-blur-xs border border-amber-200/70 w-fit mb-2 shadow-2xs">
            <Sparkles className="w-3 h-3 text-amber-600 fill-amber-500" />
            <span className="text-[11px] font-bold text-amber-900 uppercase tracking-wider">Welcome Back</span>
          </div>

          <h1 className="text-xl lg:text-2xl font-extrabold text-gray-900 mb-2 tracking-tight">
            Good Morning, Sara!
          </h1>

          <div className="flex items-center flex-wrap gap-1.5 mb-2 text-xs text-gray-700 font-medium">
            <span>You have</span>
            <Badge className="bg-[#4C1D67] hover:bg-[#3b1650] text-white text-[11px] px-2 py-0.5 rounded-md font-semibold border-0">
              7 new leads
            </Badge>
            <span>and</span>
            <Badge className="bg-[#4C1D67] hover:bg-[#3b1650] text-white text-[11px] px-2 py-0.5 rounded-md font-semibold border-0">
              5 notifications
            </Badge>
          </div>

          <p className="text-xs font-semibold text-gray-600">Let's get started!</p>
        </div>

        {/* Sara Illustration */}
        <img
          src={saraIllustration}
          alt="Sara"
          className="absolute -right-2 -bottom-5 h-[245px] object-contain pointer-events-none drop-shadow-md z-0"
        />
      </div>

      {/* Stacked Side Cards (Slightly narrower width: 230px) */}
      <div className="w-[230px] shrink-0 flex flex-col gap-2.5">
        {/* Sales Hero Card */}
        <div 
          className="flex-1 rounded-2xl p-3 flex flex-col justify-between relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #F5EEFF 0%, #EBE0FF 100%)',
            border: '1px solid #E2D2FF'
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <div className="w-6 h-6 rounded-lg bg-[#9333EA] flex items-center justify-center shadow-2xs">
                <Award className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-[11px] font-extrabold text-purple-950 uppercase tracking-wide">Sales Hero</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-white border border-purple-200 shadow-2xs flex items-center justify-center text-purple-900 font-bold text-xs overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-purple-100 to-indigo-100 flex items-center justify-center text-purple-700 font-bold text-[11px]">
                RJ
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-baseline gap-1 flex-wrap">
              <span className="text-xs font-extrabold text-gray-900">Rahul Joshi</span>
              <span className="text-[10px] text-gray-500 font-medium">(Swastik)</span>
            </div>
            <p className="text-[11px] font-bold text-purple-700 mt-0.5">
              12 bookings this month
            </p>
          </div>
        </div>

        {/* Immediate Updates Card */}
        <div 
          className="flex-1 rounded-2xl p-3 flex flex-col justify-between"
          style={{
            background: 'linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%)',
            border: '1px solid #FDE68A'
          }}
        >
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-6 rounded-lg bg-[#F59E0B] flex items-center justify-center shadow-2xs">
              <Bell className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-[11px] font-extrabold text-amber-950 uppercase tracking-wide">Immediate Updates</span>
          </div>

          <div className="bg-white rounded-xl p-2 border border-amber-200/60 shadow-2xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-amber-50 flex items-center justify-center shrink-0">
                <Clock className="w-3 h-3 text-amber-600" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-bold text-gray-800 leading-tight">Team meeting in 20m</span>
                <span className="text-[9px] font-medium text-gray-400">3:00 PM</span>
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

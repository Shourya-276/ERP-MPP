import React from 'react';
import { Target, TrendingUp } from 'lucide-react';

interface AchievedTargetCardProps {
  currentBookings?: number;
  targetBookings?: number;
  percentage?: number;
  trend?: string;
  statusText?: string;
}

const AchievedTargetCard: React.FC<AchievedTargetCardProps> = ({
  currentBookings = 32,
  targetBookings = 50,
  percentage = 53,
  trend = '+5.2%',
  statusText = 'On track',
}) => {
  // SVG Circle Progress calculation
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div
      className="rounded-3xl p-4 shadow-2xs flex flex-col justify-between h-full border border-emerald-200/50"
      style={{
        background: 'linear-gradient(135deg, #DCFCE7 0%, #F0FDF4 100%)',
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-1.5 mb-2">
        <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
          <Target className="w-3.5 h-3.5 text-emerald-700" />
        </div>
        <h3 className="text-xs font-extrabold text-gray-900">My Achieved Target</h3>
      </div>

      {/* Main Body */}
      <div className="flex items-center justify-between gap-2 flex-1">
        {/* Left Stats */}
        <div className="flex flex-col justify-center">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl lg:text-3xl font-extrabold text-gray-900 tracking-tight">{currentBookings}</span>
            <span className="text-xs font-semibold text-gray-400">/{targetBookings}</span>
          </div>
          <p className="text-[10px] font-semibold text-gray-500 mb-1.5">Bookings done</p>

          <div className="flex items-center gap-0.5 text-emerald-600 font-bold text-[11px] mb-1.5">
            <span>{trend}</span>
            <TrendingUp className="w-3 h-3" />
          </div>

          <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100/90 border border-emerald-200/80 w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
            <span className="text-[10px] font-bold text-emerald-800">{statusText}</span>
          </div>
        </div>

        {/* Right Circular Gauge */}
        <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 70 70">
            {/* Background Circle */}
            <circle
              cx="35"
              cy="35"
              r={radius}
              className="text-emerald-200/80"
              strokeWidth="6"
              stroke="currentColor"
              fill="transparent"
            />
            {/* Progress Circle */}
            <circle
              cx="35"
              cy="35"
              r={radius}
              className="text-emerald-500 transition-all duration-1000 ease-out"
              strokeWidth="6"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
            />
          </svg>
          {/* Inner Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-xs font-extrabold text-gray-900 leading-none">{percentage}%</span>
            <span className="text-[7px] font-bold text-gray-400 tracking-wider mt-0.5 uppercase">Target</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievedTargetCard;

import React from 'react';
import { Phone, Users, UserCheck, Home } from 'lucide-react';
import DateFilterDropdown from '@/components/common/DateFilterDropdown';

interface StatCardProps {
  label: string;
  value: string | number;
  trend?: { value: string; isPositive: boolean };
  icon: React.ReactNode;
  iconBg: string;
  extra?: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, trend, icon, iconBg, extra }) => (
  <div className="bg-white rounded-xl p-3 flex items-center justify-between shadow-2xs border border-gray-100/60 transition-all hover:shadow-xs">
    <div className="flex flex-col justify-between h-full">
      <div>
        <p className="text-xl lg:text-2xl font-extrabold text-gray-900 tracking-tight">{value}</p>
        {trend && (
          <div className="flex items-center gap-1 mt-0.5">
            <span className={`text-[10px] font-bold ${trend.isPositive ? 'text-emerald-600' : 'text-red-500'}`}>
              +{trend.value}
            </span>
            <span className="text-[9px] font-medium text-gray-400">vs last period</span>
          </div>
        )}
      </div>
      <div className="mt-1.5">
        <p className="text-xs font-bold text-gray-800">{label}</p>
        {extra}
      </div>
    </div>
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}>
      {icon}
    </div>
  </div>
);

const SalesStatCards: React.FC = () => {
  return (
    <div 
      className="rounded-3xl p-3.5 shadow-2xs"
      style={{ background: 'rgba(245, 213, 210, 0.35)', border: '1px solid rgba(245, 213, 210, 0.6)' }}
    >
      {/* Location, Project, Project Name header inside white container - Desktop only */}
      <div className="hidden md:block bg-white rounded-xl p-3 mb-3 shadow-2xs border border-gray-100/60">
        <div className="grid grid-cols-4 gap-3 items-center">
          <div className="border-r border-gray-100 pr-2">
            <p className="text-[11px] font-semibold text-purple-400 mb-0.5">Location</p>
            <p className="font-bold text-base lg:text-lg text-gray-900">Chembur</p>
          </div>
          <div className="border-r border-gray-100 pr-2">
            <p className="text-[11px] font-semibold text-purple-400 mb-0.5">Project</p>
            <p className="font-bold text-base lg:text-lg text-gray-900">Swastik</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold text-purple-400 mb-0.5">Project Name</p>
            <p className="font-bold text-base lg:text-lg text-gray-900">Swastik Legacy</p>
          </div>
          <div className="flex justify-end">
            <DateFilterDropdown />
          </div>
        </div>
      </div>

      {/* Stats row - Horizontal swipe/scroll on mobile, 4-col grid on desktop */}
      <div className="flex md:grid md:grid-cols-4 overflow-x-auto md:overflow-visible no-scrollbar gap-2.5 mb-3 pb-1 md:pb-0 snap-x">
        <div className="min-w-[145px] sm:min-w-[160px] md:min-w-0 shrink-0 md:shrink flex-1 snap-start">
          <StatCard
            label="Calls Done"
            value={312}
            trend={{ value: '12%', isPositive: true }}
            icon={<Phone className="w-4 h-4 text-blue-600" />}
            iconBg="bg-blue-100/80"
          />
        </div>
        <div className="min-w-[145px] sm:min-w-[160px] md:min-w-0 shrink-0 md:shrink flex-1 snap-start">
          <StatCard
            label="Total Visits"
            value={18}
            trend={{ value: '12%', isPositive: true }}
            icon={<Users className="w-4 h-4 text-purple-600" />}
            iconBg="bg-purple-100/80"
          />
        </div>
        <div className="min-w-[145px] sm:min-w-[160px] md:min-w-0 shrink-0 md:shrink flex-1 snap-start">
          <StatCard
            label="Total Revisits"
            value="5/18"
            trend={{ value: '12%', isPositive: true }}
            icon={<UserCheck className="w-4 h-4 text-emerald-600" />}
            iconBg="bg-emerald-100/80"
          />
        </div>
        <div className="min-w-[145px] sm:min-w-[160px] md:min-w-0 shrink-0 md:shrink flex-1 snap-start">
          <StatCard
            label="Bookings"
            value={5}
            trend={{ value: '12%', isPositive: true }}
            icon={<Home className="w-4 h-4 text-orange-600" />}
            iconBg="bg-orange-100/80"
            extra={
              <span className="text-[9px] font-semibold text-gray-400">
                Visit: Booking <strong className="text-gray-700">4:1</strong>
              </span>
            }
          />
        </div>
      </div>

      {/* Booking Prospect row inside white container */}
      <div className="bg-white rounded-xl p-3 shadow-2xs border border-gray-100/60">
        <h3 className="text-xs font-bold text-gray-900 mb-2.5">Booking Prospect</h3>
        <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
          {/* Hot Leads */}
          <div 
            className="rounded-xl p-2 sm:p-2.5 flex flex-col justify-between"
            style={{
              background: '#FEF2F2',
              borderTop: '3px solid #EF4444',
            }}
          >
            <div>
              <div className="flex items-center justify-between mb-0.5">
                <p className="text-base sm:text-xl font-extrabold text-gray-900">87</p>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                  <span className="text-[9px] sm:text-[11px] font-bold text-red-600">Hot Lead</span>
                </div>
              </div>
              <p className="text-[9px] sm:text-[10px] text-gray-400 font-medium mb-2 truncate">High priority</p>
            </div>
            <div className="h-1 bg-gradient-to-r from-red-500 to-red-200 rounded-full w-full"></div>
          </div>

          {/* Warm Leads */}
          <div 
            className="rounded-xl p-2 sm:p-2.5 flex flex-col justify-between"
            style={{
              background: '#FFFBEB',
              borderTop: '3px solid #F59E0B',
            }}
          >
            <div>
              <div className="flex items-center justify-between mb-0.5">
                <p className="text-base sm:text-xl font-extrabold text-gray-900">34</p>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                  <span className="text-[9px] sm:text-[11px] font-bold text-amber-600">Warm Lead</span>
                </div>
              </div>
              <p className="text-[9px] sm:text-[10px] text-gray-400 font-medium mb-2 truncate">Medium priority</p>
            </div>
            <div className="h-1 bg-gradient-to-r from-amber-500 to-amber-200 rounded-full w-full"></div>
          </div>

          {/* Cold Leads */}
          <div 
            className="rounded-xl p-2 sm:p-2.5 flex flex-col justify-between"
            style={{
              background: '#F0F9FF',
              borderTop: '3px solid #3B82F6',
            }}
          >
            <div>
              <div className="flex items-center justify-between mb-0.5">
                <p className="text-base sm:text-xl font-extrabold text-gray-900">45</p>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  <span className="text-[9px] sm:text-[11px] font-bold text-blue-600">Cold Lead</span>
                </div>
              </div>
              <p className="text-[9px] sm:text-[10px] text-gray-400 font-medium mb-2 truncate">Low priority</p>
            </div>
            <div className="h-1 bg-gradient-to-r from-blue-500 to-blue-200 rounded-full w-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesStatCards;

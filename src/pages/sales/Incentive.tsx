import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import DashboardHeader from '@/components/layout/DashboardHeader';
import SalesSidebar from '@/features/sales/components/SalesSidebar';
import { cn } from '@/lib/utils';
import PerformanceAnalyticsTab from '@/features/sales/incentive/PerformanceAnalyticsTab';
import MyIncentivesTab from '@/features/sales/incentive/MyIncentivesTab';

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
              <span className="text-[#60337C] font-extrabold">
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
                    ? 'bg-[#60337C] text-white shadow-xs'
                    : 'text-[#60337C] hover:text-purple-950 font-extrabold'
                )}
              >
                Performance Analytics
              </button>
              <button
                onClick={() => setActiveTab('incentives')}
                className={cn(
                  'px-6 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer',
                  activeTab === 'incentives'
                    ? 'bg-[#60337C] text-white shadow-xs'
                    : 'text-[#60337C] hover:text-purple-950 font-extrabold'
                )}
              >
                My Incentives
              </button>
            </div>
          </div>

          {/* Main Tab Content View */}
          <div className="p-6">
            {activeTab === 'analytics' ? (
              <PerformanceAnalyticsTab activeQ={activeQ} setActiveQ={setActiveQ} />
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

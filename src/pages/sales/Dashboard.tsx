import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import DashboardHeader from '@/components/layout/DashboardHeader';
import SalesSidebar from '@/features/sales/components/SalesSidebar';
import SalesGreetingCard from '@/features/sales/components/SalesGreetingCard';
import SalesStatCards from '@/features/sales/components/SalesStatCards';
import AchievedTargetCard from '@/features/sales/components/AchievedTargetCard';
import AlertsCard from '@/features/sales/components/AlertsCard';
import FollowUpsCard from '@/features/sales/components/FollowUpsCard';
import SiteVisitsCard from '@/features/sales/components/SiteVisitsCard';
import LeadEngagementCard from '@/features/sales/components/LeadEngagementCard';
import OutcomeTrackingChart from '@/features/sales/components/OutcomeTrackingChart';
import CalendarWidget from '@/components/common/CalendarWidget';

const SalesDashboard: React.FC = () => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // If user is receptionist, redirect to receptionist dashboard
  if (user?.role === 'Receptionist') {
    return <Navigate to="/receptionist" replace />;
  }

  if (user?.role === 'PRESALES') {
    return <Navigate to="/presales/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-[#F8F5FF] md:bg-muted/30">
      <DashboardHeader />

      <div className="flex h-auto md:h-[calc(100vh-64px)] overflow-y-auto md:overflow-hidden">
        <SalesSidebar />

        <main className="flex-1 p-2.5 sm:p-3 md:p-4 overflow-x-hidden overflow-y-auto space-y-3 md:space-y-4">
          {/* Top section: Welcome Section (Greeting + Sales Hero + Immediate Updates) + Calendar */}
          <div className="flex flex-col md:flex-row gap-3 md:gap-3.5">
            <div className="flex-1 min-w-0">
              <SalesGreetingCard />
            </div>
            {/* Calendar Widget wrapper */}
            <div className="w-full md:w-[310px] shrink-0">
              <CalendarWidget variant="sales" />
            </div>
          </div>

          {/* Stats + Target & Alerts column */}
          <div className="flex flex-col md:flex-row gap-3 md:gap-3.5">
            <div className="flex-1 min-w-0">
              <SalesStatCards />
            </div>
            {/* Achieved Target & Alerts column equal width matching Calendar (310px) on desktop */}
            <div className="w-full md:w-[310px] shrink-0 flex flex-col gap-3">
              <div className="flex-1">
                <AchievedTargetCard />
              </div>
              <div className="flex-1">
                <AlertsCard />
              </div>
            </div>
          </div>

          {/* Follow Ups, Site Visits, Lead Engagement Container */}
          <div className="bg-[#C8E1FF80] p-2.5 sm:p-3 md:p-3.5 rounded-[20px]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-3.5">
              <FollowUpsCard />
              <SiteVisitsCard />
              <LeadEngagementCard />
            </div>
          </div>

          {/* Outcome Tracking Chart */}
          <div className="bg-[#CDFDD280] p-2.5 sm:p-3 md:p-3.5 rounded-[20px]">
            <OutcomeTrackingChart />
          </div>
        </main>
      </div>
    </div>
  );
};

export default SalesDashboard;

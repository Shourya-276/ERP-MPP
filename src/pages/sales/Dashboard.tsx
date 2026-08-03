import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import SalesSidebar from '@/components/dashboard/sales/SalesSidebar';
import SalesGreetingCard from '@/components/dashboard/sales/SalesGreetingCard';
import SalesStatCards from '@/components/dashboard/sales/SalesStatCards';
import AchievedTargetCard from '@/components/dashboard/sales/AchievedTargetCard';
import AlertsCard from '@/components/dashboard/sales/AlertsCard';
import FollowUpsCard from '@/components/dashboard/sales/FollowUpsCard';
import SiteVisitsCard from '@/components/dashboard/sales/SiteVisitsCard';
import LeadEngagementCard from '@/components/dashboard/sales/LeadEngagementCard';
import OutcomeTrackingChart from '@/components/dashboard/sales/OutcomeTrackingChart';
import CalendarWidget from '@/components/dashboard/CalendarWidget';

const SalesDashboard: React.FC = () => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // If user is receptionist, redirect to receptionist dashboard
  if (user?.role === 'Receptionist') {
    return <Navigate to="/receptionist" replace />;
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <DashboardHeader />

      <div className="flex h-[calc(100vh-64px)] overflow-hidden">
        <SalesSidebar />

        <main className="flex-1 p-4 overflow-auto space-y-4">
          {/* Top section: Welcome Section (Greeting + Sales Hero + Immediate Updates) + Calendar */}
          <div className="flex gap-3.5">
            <div className="flex-1 min-w-0">
              <SalesGreetingCard />
            </div>
            {/* Calendar Widget wrapper */}
            <div className="w-[310px] shrink-0">
              <CalendarWidget />
            </div>
          </div>

          {/* Stats + Target & Alerts column - side by side */}
          <div className="flex gap-3.5">
            <div className="flex-1 min-w-0">
              <SalesStatCards />
            </div>
            {/* Achieved Target & Alerts column equal width matching Calendar (310px) */}
            <div className="w-[310px] shrink-0 flex flex-col gap-3">
              <div className="flex-1">
                <AchievedTargetCard />
              </div>
              <div className="flex-1">
                <AlertsCard />
              </div>
            </div>
          </div>

          {/* Follow Ups, Site Visits, Lead Engagement Container */}
          <div className="bg-[#C8E1FF80] p-3.5 rounded-[20px]">
            <div className="grid grid-cols-3 gap-3.5">
              <FollowUpsCard />
              <SiteVisitsCard />
              <LeadEngagementCard />
            </div>
          </div>

          {/* Outcome Tracking Chart */}
          <div className="bg-[#CDFDD280] p-3.5 rounded-[20px]">
            <OutcomeTrackingChart />
          </div>
        </main>
      </div>
    </div>
  );
};

export default SalesDashboard;

import { useNavigate } from 'react-router-dom';
import { MapPin, Phone } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import CalendarWidget from '@/components/common/CalendarWidget';
import PreSalesLayout from '@/features/presales/components/PreSalesLayout';
import PreSalesWelcomeBanner from '@/features/presales/components/PreSalesWelcomeBanner';
import PreSalesContextBar from '@/features/presales/components/PreSalesContextBar';
import PreSalesTargetCard from '@/features/presales/components/PreSalesTargetCard';
import PreSalesAlertsCard from '@/features/presales/components/PreSalesAlertsCard';
import PreSalesActivityCard from '@/features/presales/components/PreSalesActivityCard';
import PreSalesEngagementCard from '@/features/presales/components/PreSalesEngagementCard';
import PreSalesLeadsBySource from '@/features/presales/components/PreSalesLeadsBySource';
import { usePreSalesDashboard } from '@/features/presales/hooks/usePreSalesDashboard';
import { PRESALES_NAV_ROUTES } from '@/features/presales/utils/presales.utils';
import type { PreSalesNavId } from '@/features/presales/types/presales.types';

const PreSalesDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    activeNav,
    setActiveNav,
    filters,
    activeContext,
    contextOptions,
    data,
    filteredSources,
    isError,
    refetch,
    setContextId,
    setDatePreset,
    setCustomRange,
    setSearchQuery,
  } = usePreSalesDashboard();

  const handleSelectNav = (id: PreSalesNavId) => {
    setActiveNav(id);
    const targetRoute = PRESALES_NAV_ROUTES[id];
    if (targetRoute && id !== 'dashboard') {
      navigate(targetRoute);
    }
  };

  return (
    <PreSalesLayout
      activeNav={activeNav}
      onSelectNav={handleSelectNav}
      searchQuery={filters.searchQuery}
      onSearchChange={setSearchQuery}
    >
      {isError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 flex items-center justify-between text-xs text-red-700">
          <span>Unable to refresh Pre-Sales metrics right now.</span>
          <button
            type="button"
            onClick={() => void refetch()}
            className="font-bold underline hover:text-red-900"
          >
            Retry
          </button>
        </div>
      )}

      {/* Row 1: Welcome Banner + December Calendar */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <div className="xl:col-span-8 flex flex-col justify-end">
          <PreSalesWelcomeBanner
            userName={user?.name}
            newLeadsCount={data.newLeadsCount}
            notificationsCount={data.notificationsCount}
          />
        </div>
        <div className="hidden md:block xl:col-span-4">
          <CalendarWidget variant="sales" />
        </div>
      </div>

      {/* Row 2: Project Context + 4 KPIs | Target + Alerts */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <div className="xl:col-span-8">
          <PreSalesContextBar
            activeContext={activeContext}
            contextOptions={contextOptions}
            onSelectContext={setContextId}
            onSelectDatePreset={setDatePreset}
            onSelectCustomRange={setCustomRange}
            kpis={data.kpis}
          />
        </div>
        <div className="xl:col-span-4 flex flex-col gap-3 justify-between">
          <PreSalesTargetCard metrics={data.target} />
          <PreSalesAlertsCard alerts={data.alerts} />
        </div>
      </div>

      {/* Row 3: Follow Ups, Site Visit, Lead Engagement */}
      <div className="bg-[#EEF4FF]/70 rounded-2xl p-3 sm:p-3.5 border border-[#E2ECFF]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <PreSalesActivityCard
            title="Follow Ups"
            accent="blue"
            icon={<Phone className="w-4 h-4" />}
            section={data.followUps}
          />
          <PreSalesActivityCard
            title="Site Visit"
            accent="purple"
            icon={<MapPin className="w-4 h-4" />}
            section={data.siteVisits}
          />
          <PreSalesEngagementCard tiers={data.leadEngagement} />
        </div>
      </div>

      {/* Row 4: Leads by Source */}
      <PreSalesLeadsBySource groups={filteredSources} />
    </PreSalesLayout>
  );
};

export default PreSalesDashboard;

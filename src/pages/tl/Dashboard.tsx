import CalendarWidget from '@/components/common/CalendarWidget';
import DashboardWelcomeRow from '@/components/common/DashboardWelcomeRow';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import TlActivityRow from '@/features/tl/components/TlActivityRow';
import TlDrillDownModal from '@/features/tl/components/TlDrillDownModal';
import TlKpiGrid from '@/features/tl/components/TlKpiGrid';
import TlLayout from '@/features/tl/components/TlLayout';
import TlOutcomeChart from '@/features/tl/components/TlOutcomeChart';
import TlTargetAlertsColumn from '@/features/tl/components/TlTargetAlertsColumn';
import TlTeamDashboard from '@/features/tl/components/TlTeamDashboard';
import { useTlDashboard } from '@/features/tl/hooks/useTlDashboard';

const TlDashboardPage = () => {
  const { user } = useAuth();
  const state = useTlDashboard();

  return (
    <TlLayout
      activeNav="dashboard"
      searchQuery={state.headerSearch}
      onSearchChange={state.setHeaderSearch}
    >
      <div className="space-y-3">
        <DashboardWelcomeRow
          userName={user?.name}
          fallbackName="Sara"
          leadCount={7}
          notificationCount={5}
          calendar={<CalendarWidget variant="operations" />}
        />

        {/* My Dashboard / Team Dashboard Tab Switcher */}
        <div className="flex items-center gap-6 border-b border-gray-200 px-1">
          <button
            type="button"
            onClick={() => state.setActiveTab('my')}
            className={cn(
              'pb-2 text-sm font-semibold relative transition-colors',
              state.activeTab === 'my'
                ? 'text-[#60337C] font-bold'
                : 'text-gray-400 hover:text-gray-700'
            )}
          >
            My Dashboard
            {state.activeTab === 'my' && (
              <span className="absolute left-0 right-0 bottom-0 h-0.5 rounded-full bg-[#60337C]" />
            )}
          </button>
          <button
            type="button"
            onClick={() => state.setActiveTab('team')}
            className={cn(
              'pb-2 text-sm font-semibold relative transition-colors',
              state.activeTab === 'team'
                ? 'text-[#60337C] font-bold'
                : 'text-gray-400 hover:text-gray-700'
            )}
          >
            Team Dashboard
            {state.activeTab === 'team' && (
              <span className="absolute left-0 right-0 bottom-0 h-0.5 rounded-full bg-[#60337C]" />
            )}
          </button>
        </div>

        {state.activeTab === 'my' ? (
          <div className="space-y-3">
            <div className="flex flex-col lg:flex-row gap-3 items-stretch">
              <div
                className="flex-1 min-w-0 rounded-3xl p-3.5 space-y-3"
                style={{
                  background: 'rgba(245, 213, 210, 0.35)',
                  border: '1px solid rgba(245, 213, 210, 0.6)',
                }}
              >
                <TlKpiGrid />
                <TlActivityRow onOpenDrillDown={state.setActiveDrillDown} />
              </div>

              <TlTargetAlertsColumn />
            </div>

            <TlOutcomeChart
              selectedMetric={state.selectedMetric}
              onSelectMetric={state.setSelectedMetric}
              selectedQuarter={state.selectedQuarter}
              onSelectQuarter={state.setSelectedQuarter}
              data={state.outcomeData}
            />
          </div>
        ) : (
          <TlTeamDashboard
            memberSearch={state.memberSearch}
            onMemberSearchChange={state.setMemberSearch}
            selectedProject={state.selectedProject}
            onSelectProject={state.setSelectedProject}
            members={state.filteredMembers}
          />
        )}
      </div>

      <TlDrillDownModal
        activeType={state.activeDrillDown}
        onClose={() => state.setActiveDrillDown(null)}
      />
    </TlLayout>
  );
};

export default TlDashboardPage;

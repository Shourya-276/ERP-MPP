import { useState } from 'react';
import WelcomeBanner from '@/components/common/WelcomeBanner';
import { useAuth } from '@/contexts/AuthContext';
import LocationSummaryModal from '@/features/sales/components/LocationSummaryModal';
import TlLayout from '@/features/tl/components/TlLayout';
import TlMonthlyUnitsChart from '@/features/tl/components/TlMonthlyUnitsChart';
import TlProjectContextBar from '@/features/tl/components/TlProjectContextBar';
import TlProjectStats from '@/features/tl/components/TlProjectStats';

const TlProjectDashboardPage = () => {
  const { user } = useAuth();
  const [headerSearch, setHeaderSearch] = useState('');
  const [locationModalOpen, setLocationModalOpen] = useState(false);

  const displayName = user?.name?.trim() || 'Sara';

  return (
    <TlLayout
      activeNav="projects"
      searchQuery={headerSearch}
      onSearchChange={setHeaderSearch}
    >
      <div className="space-y-4">
        <div className="flex items-center gap-1.5 text-xs font-medium text-gray-400">
          <span>Projects</span>
          <span>/</span>
          <span className="text-[#1E142D] font-bold">Project Dashboard</span>
        </div>

        <WelcomeBanner
          userName={displayName}
          title={`Welcome to Swastik Developers, ${displayName}!`}
          gender={user?.gender}
          showBuilding
          newLeadsCount={7}
          notificationsCount={5}
        />

        <div
          className="rounded-3xl p-3.5 sm:p-4 space-y-3"
          style={{
            background: 'rgba(245, 213, 210, 0.35)',
            border: '1px solid rgba(245, 213, 210, 0.6)',
          }}
        >
          <TlProjectContextBar />
          <TlProjectStats
            onViewLocationSummary={() => setLocationModalOpen(true)}
          />
          <TlMonthlyUnitsChart />
        </div>
      </div>

      <LocationSummaryModal
        isOpen={locationModalOpen}
        onClose={() => setLocationModalOpen(false)}
      />
    </TlLayout>
  );
};

export default TlProjectDashboardPage;

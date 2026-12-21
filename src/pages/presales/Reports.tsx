import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { DatePreset } from '@/components/common/DateFilterDropdown';
import PreSalesLayout from '@/features/presales/components/PreSalesLayout';
import ReportFilterBar from '@/features/presales/components/reports/ReportFilterBar';
import ReportDonutCards from '@/features/presales/components/reports/ReportDonutCards';
import ReportFunnelCard from '@/features/presales/components/reports/ReportFunnelCard';
import ReportFollowUpsCard from '@/features/presales/components/reports/ReportFollowUpsCard';
import ReportKeyInsightsCard from '@/features/presales/components/reports/ReportKeyInsightsCard';
import { getFilteredReportData } from '@/features/presales/constants/presalesReports.constants';
import type { PreSalesNavId } from '@/features/presales/types/presales.types';
import { PRESALES_NAV_ROUTES } from '@/features/presales/utils/presales.utils';

const PreSalesReportsPage = () => {
  const navigate = useNavigate();

  const [headerSearch, setHeaderSearch] = useState('');
  const [projectId, setProjectId] = useState('vighnharta-aaradhya');
  const [campaignId, setCampaignId] = useState('blissful-1rk');
  const [platformId, setPlatformId] = useState('facebook');
  const [datePreset, setDatePreset] = useState<DatePreset>('This Month');

  const reportData = useMemo(
    () => getFilteredReportData(projectId, campaignId, platformId, datePreset),
    [projectId, campaignId, platformId, datePreset]
  );

  const handleSelectNav = (id: PreSalesNavId) => {
    const targetRoute = PRESALES_NAV_ROUTES[id];
    if (targetRoute && id !== 'reports') {
      navigate(targetRoute);
    }
  };

  return (
    <PreSalesLayout
      activeNav="reports"
      onSelectNav={handleSelectNav}
      searchQuery={headerSearch}
      onSearchChange={setHeaderSearch}
    >
      <div className="space-y-4">
        <h1 className="text-lg sm:text-xl font-bold text-[#1E142D]">
          Pre-Sales Report
        </h1>

        <ReportFilterBar
          projectId={projectId}
          campaignId={campaignId}
          platformId={platformId}
          totalLeads={reportData.totalLeads}
          onSelectProject={setProjectId}
          onSelectCampaign={setCampaignId}
          onSelectPlatform={setPlatformId}
          onSelectDatePreset={setDatePreset}
        />

        <ReportDonutCards
          siteVisitExecution={reportData.siteVisitExecution}
          leadEngagement={reportData.leadEngagement}
        />

        <ReportFunnelCard items={reportData.funnel} />

        <ReportFollowUpsCard
          chartRows={reportData.followUpChart}
          summaries={reportData.followUpSummaries}
        />

        <ReportKeyInsightsCard insights={reportData.insights} />
      </div>
    </PreSalesLayout>
  );
};

export default PreSalesReportsPage;

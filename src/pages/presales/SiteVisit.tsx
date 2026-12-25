import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LeadPreviewPanel from '@/features/sales/components/LeadPreviewPanel';
import PreSalesLayout from '@/features/presales/components/PreSalesLayout';
import PreSalesLeadsStats from '@/features/presales/components/leads/PreSalesLeadsStats';
import SiteVisitToolbar from '@/features/presales/components/site-visit/SiteVisitToolbar';
import SiteVisitTable from '@/features/presales/components/site-visit/SiteVisitTable';
import SiteVisitMobileCards from '@/features/presales/components/site-visit/SiteVisitMobileCards';
import RevisitSection from '@/features/presales/components/site-visit/RevisitSection';
import { PRESALES_SITE_VISIT_STATS } from '@/features/presales/constants/presalesSiteVisit.constants';
import { usePreSalesSiteVisit } from '@/features/presales/hooks/usePreSalesSiteVisit';
import type { PreSalesNavId } from '@/features/presales/types/presales.types';
import { PRESALES_NAV_ROUTES } from '@/features/presales/utils/presales.utils';

const PreSalesSiteVisitPage = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<'site-visit' | 'revisit'>(
    'site-visit'
  );
  const state = usePreSalesSiteVisit();

  const handleSelectNav = (id: PreSalesNavId) => {
    const targetRoute = PRESALES_NAV_ROUTES[id];
    if (targetRoute && id !== 'site-visit') {
      navigate(targetRoute);
    }
  };

  return (
    <PreSalesLayout
      activeNav="site-visit"
      onSelectNav={handleSelectNav}
      searchQuery={state.headerSearch}
      onSearchChange={state.setHeaderSearch}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h1 className="text-xl sm:text-[22px] font-bold text-[#1E142D]">
            <span className="md:hidden">
              {activeSection === 'site-visit' ? 'Site Visit' : 'Revisit Table'}
            </span>
            <span className="hidden md:inline">Site Visits</span>
          </h1>

          <div className="inline-flex items-center gap-1.5 rounded-xl bg-white p-1 border border-[#E2D4F0] shadow-2xs">
            <button
              type="button"
              onClick={() => setActiveSection('site-visit')}
              className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                activeSection === 'site-visit'
                  ? 'bg-[#60337C] text-white shadow-2xs'
                  : 'text-[#60337C] hover:bg-[#FAF7FD]'
              }`}
            >
              Site Visit
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('revisit')}
              className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                activeSection === 'revisit'
                  ? 'bg-[#60337C] text-white shadow-2xs'
                  : 'text-[#60337C] hover:bg-[#FAF7FD]'
              }`}
            >
              Revisit Table
            </button>
          </div>
        </div>

        <PreSalesLeadsStats items={PRESALES_SITE_VISIT_STATS} />

        {activeSection === 'site-visit' ? (
          <section className="md:bg-white md:rounded-2xl md:border md:border-gray-100 md:shadow-2xs pb-3 space-y-3">
            <SiteVisitToolbar
              activeTab={state.activeTab}
              onSelectTab={state.setActiveTab}
              searchQuery={state.tableSearch}
              onSearchChange={state.setTableSearch}
              visibleColumns={state.visibleColumns}
              onToggleColumn={state.toggleColumn}
              onClearColumns={state.clearColumns}
              onSelectAllColumns={state.selectAllColumns}
              filters={state.filters}
              onToggleFilterOption={state.toggleFilterOption}
              onResetFilters={state.resetFilters}
              onDownloadExcel={state.downloadExcel}
            />

            <SiteVisitTable
              records={state.filteredVisits}
              visibleColumns={state.visibleColumns}
              onVisitAction={state.handleVisitAction}
              onRowClick={state.openVisitOverview}
            />

            <SiteVisitMobileCards
              records={state.filteredVisits}
              onVisitAction={state.handleVisitAction}
              onCardClick={state.openVisitOverview}
            />
          </section>
        ) : (
          <RevisitSection headerSearch={state.headerSearch} />
        )}
      </div>

      <LeadPreviewPanel
        isOpen={state.isPreviewOpen}
        onClose={state.closePreview}
        lead={state.selectedLead}
        defaultTab={state.previewTab}
        openChatView={state.openChatView}
        sourceContext="sitevisit"
        basePath="/presales"
      />
    </PreSalesLayout>
  );
};

export default PreSalesSiteVisitPage;

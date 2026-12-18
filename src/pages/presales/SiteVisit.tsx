import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import PreSalesLayout from '@/features/presales/components/PreSalesLayout';
import PreSalesLeadsStats from '@/features/presales/components/leads/PreSalesLeadsStats';
import SiteVisitToolbar from '@/features/presales/components/site-visit/SiteVisitToolbar';
import SiteVisitTable from '@/features/presales/components/site-visit/SiteVisitTable';
import SiteVisitMobileCards from '@/features/presales/components/site-visit/SiteVisitMobileCards';
import RevisitSection from '@/features/presales/components/site-visit/RevisitSection';
import {
  DEFAULT_VISIBLE_SITE_VISIT_COLUMNS,
  EMPTY_SITE_VISIT_FILTERS,
  INITIAL_PRESALES_SITE_VISITS,
  PRESALES_SITE_VISIT_STATS,
  SITE_VISIT_COLUMN_OPTIONS,
} from '@/features/presales/constants/presalesSiteVisit.constants';
import type { PreSalesNavId } from '@/features/presales/types/presales.types';
import type {
  PreSalesSiteVisitRecord,
  SiteVisitColumnId,
  SiteVisitFilterKey,
  SiteVisitFilterState,
  SiteVisitTabId,
} from '@/features/presales/types/presalesSiteVisit.types';
import {
  downloadCsvFile,
  PRESALES_NAV_ROUTES,
} from '@/features/presales/utils/presales.utils';
import {
  buildSiteVisitsCsv,
  filterSiteVisits,
} from '@/features/presales/utils/presalesSiteVisit.utils';

const PreSalesSiteVisitPage = () => {
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState<'site-visit' | 'revisit'>(
    'site-visit'
  );
  const [activeTab, setActiveTab] = useState<SiteVisitTabId>('all');
  const [headerSearch, setHeaderSearch] = useState('');
  const [tableSearch, setTableSearch] = useState('');
  const [visibleColumns, setVisibleColumns] = useState<SiteVisitColumnId[]>(
    DEFAULT_VISIBLE_SITE_VISIT_COLUMNS
  );
  const [filters, setFilters] = useState<SiteVisitFilterState>(
    EMPTY_SITE_VISIT_FILTERS
  );

  const combinedSearch = tableSearch || headerSearch;

  const filteredVisits = useMemo(
    () =>
      filterSiteVisits(
        INITIAL_PRESALES_SITE_VISITS,
        activeTab,
        combinedSearch,
        filters
      ),
    [activeTab, combinedSearch, filters]
  );

  const handleSelectNav = (id: PreSalesNavId) => {
    const targetRoute = PRESALES_NAV_ROUTES[id];
    if (targetRoute && id !== 'site-visit') {
      navigate(targetRoute);
    }
  };

  const handleToggleColumn = (colId: SiteVisitColumnId) => {
    setVisibleColumns((prev) =>
      prev.includes(colId)
        ? prev.filter((id) => id !== colId)
        : [...prev, colId]
    );
  };

  const handleToggleFilterOption = (key: SiteVisitFilterKey, option: string) => {
    setFilters((prev) => {
      const current = prev[key];
      const next = current.includes(option)
        ? current.filter((item) => item !== option)
        : [...current, option];
      return { ...prev, [key]: next };
    });
  };

  const handleDownloadExcel = () => {
    downloadCsvFile(buildSiteVisitsCsv(filteredVisits), 'presales-site-visits.csv');
    toast.success(`Downloaded ${filteredVisits.length} site visit records.`);
  };

  const handleVisitAction = (action: string, record: PreSalesSiteVisitRecord) => {
    toast.info(`${action} action for ${record.leadName} (${record.id})`);
  };

  return (
    <PreSalesLayout
      activeNav="site-visit"
      onSelectNav={handleSelectNav}
      searchQuery={headerSearch}
      onSearchChange={setHeaderSearch}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h1 className="text-lg sm:text-xl font-bold text-[#1E142D]">
            <span className="md:hidden">
              {activeSection === 'site-visit' ? 'Site Visit' : 'Revisit Table'}
            </span>
            <span className="hidden md:inline">Site Visits</span>
          </h1>

          <div className="inline-flex items-center gap-1.5 rounded-xl bg-white p-1 border border-[#E2D4F0] shadow-2xs">
            <button
              type="button"
              onClick={() => setActiveSection('site-visit')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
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
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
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
              activeTab={activeTab}
              onSelectTab={setActiveTab}
              searchQuery={tableSearch}
              onSearchChange={setTableSearch}
              visibleColumns={visibleColumns}
              onToggleColumn={handleToggleColumn}
              onClearColumns={() => setVisibleColumns([])}
              onSelectAllColumns={() =>
                setVisibleColumns(SITE_VISIT_COLUMN_OPTIONS.map((c) => c.id))
              }
              filters={filters}
              onToggleFilterOption={handleToggleFilterOption}
              onResetFilters={() => setFilters(EMPTY_SITE_VISIT_FILTERS)}
              onDownloadExcel={handleDownloadExcel}
            />

            <SiteVisitTable
              records={filteredVisits}
              visibleColumns={visibleColumns}
              onVisitAction={handleVisitAction}
            />

            <SiteVisitMobileCards
              records={filteredVisits}
              onVisitAction={handleVisitAction}
            />
          </section>
        ) : (
          <RevisitSection headerSearch={headerSearch} />
        )}
      </div>
    </PreSalesLayout>
  );
};

export default PreSalesSiteVisitPage;

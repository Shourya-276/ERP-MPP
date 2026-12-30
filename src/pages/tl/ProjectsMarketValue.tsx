import { X } from 'lucide-react';
import LeadPreviewPanel from '@/features/sales/components/LeadPreviewPanel';
import TlLayout from '@/features/tl/components/TlLayout';
import TlMarketValueMobileCards from '@/features/tl/components/market-value/TlMarketValueMobileCards';
import TlMarketValueStats from '@/features/tl/components/market-value/TlMarketValueStats';
import TlMarketValueTable from '@/features/tl/components/market-value/TlMarketValueTable';
import TlMarketValueToolbar from '@/features/tl/components/market-value/TlMarketValueToolbar';
import { useTlMarketValue } from '@/features/tl/hooks/useTlMarketValue';

const TlProjectsMarketValuePage = () => {
  const state = useTlMarketValue();

  return (
    <TlLayout
      activeNav="projects"
      searchQuery={state.headerSearch}
      onSearchChange={state.setHeaderSearch}
    >
      <div className="space-y-4">
        <div className="flex items-center gap-1.5 text-xs font-medium text-gray-400">
          <span>Projects</span>
          <span>&gt;</span>
          <span className="text-[#1E142D] font-bold">Market Value</span>
        </div>

        <TlMarketValueStats />

        {state.activeFilterChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {state.activeFilterChips.map(({ key, value }) => (
              <button
                key={`${key}-${value}`}
                type="button"
                onClick={() => state.toggleFilterOption(key, value)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE6FA] text-[#4A1D59] text-xs font-semibold hover:bg-[#E2D4F5]"
              >
                <span>{value}</span>
                <X className="w-3 h-3" />
              </button>
            ))}
          </div>
        )}

        <section className="md:bg-white md:rounded-2xl md:border md:border-gray-100 md:shadow-2xs pb-3 space-y-3">
          <TlMarketValueToolbar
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

          <TlMarketValueTable
            records={state.filteredRecords}
            visibleColumns={state.visibleColumns}
            onRowClick={state.openOverview}
          />

          <TlMarketValueMobileCards
            records={state.filteredRecords}
            onCardClick={state.openOverview}
          />
        </section>
      </div>

      <LeadPreviewPanel
        isOpen={state.isPreviewOpen}
        onClose={state.closePreview}
        lead={state.selectedLead}
        defaultTab={state.previewTab}
        openChatView={state.openChatView}
        basePath="/tl/projects"
        enableReassign
      />
    </TlLayout>
  );
};

export default TlProjectsMarketValuePage;

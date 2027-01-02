import { X } from 'lucide-react';
import LeadPreviewPanel from '@/features/sales/components/LeadPreviewPanel';
import TlLayout from '@/features/tl/components/TlLayout';
import TlCancellationMobileCards from '@/features/tl/components/cancellation/TlCancellationMobileCards';
import TlCancellationTable from '@/features/tl/components/cancellation/TlCancellationTable';
import TlCancellationToolbar from '@/features/tl/components/cancellation/TlCancellationToolbar';
import TlStatCardsGrid from '@/features/tl/components/common/TlStatCardsGrid';
import { TL_CANCELLATION_STATS } from '@/features/tl/constants/tlCancellation.constants';
import { useTlCancellation } from '@/features/tl/hooks/useTlCancellation';

const TlProjectsCancellationPage = () => {
  const state = useTlCancellation();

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
          <span className="text-[#1E142D] font-bold">Cancellation</span>
        </div>

        <TlStatCardsGrid items={TL_CANCELLATION_STATS} />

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
          <TlCancellationToolbar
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

          <TlCancellationTable
            records={state.filteredRecords}
            visibleColumns={state.visibleColumns}
            onRowClick={state.openOverview}
          />

          <TlCancellationMobileCards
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

export default TlProjectsCancellationPage;

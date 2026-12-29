import { X } from 'lucide-react';
import PreSalesLeadsStats from '@/features/presales/components/leads/PreSalesLeadsStats';
import TlCostSheetModal from '@/features/tl/components/inventory/TlCostSheetModal';
import LeadPreviewPanel from '@/features/sales/components/LeadPreviewPanel';
import TlLayout from '@/features/tl/components/TlLayout';
import TlRevisitMobileCards from '@/features/tl/components/TlRevisitMobileCards';
import TlRevisitReportTab from '@/features/tl/components/TlRevisitReportTab';
import TlRevisitTable from '@/features/tl/components/TlRevisitTable';
import TlRevisitToolbar from '@/features/tl/components/TlRevisitToolbar';
import {
  TL_REVISIT_STATS,
  type TlRevisitMainTab,
} from '@/features/tl/constants/tlRevisit.constants';
import { useTlRevisit } from '@/features/tl/hooks/useTlRevisit';
import { cn } from '@/lib/utils';

const SUB_TABS: Array<{ id: TlRevisitMainTab; label: string }> = [
  { id: 'all-revisit', label: 'All Revisit' },
  { id: 'report', label: 'Revisit Report' },
];

const TlProjectsRevisitPage = () => {
  const state = useTlRevisit();
  const activeTabLabel =
    SUB_TABS.find((t) => t.id === state.mainTab)?.label ?? 'All Revisit';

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
          <span>Revisits</span>
          <span>&gt;</span>
          <span className="text-[#1E142D] font-bold">{activeTabLabel}</span>
        </div>

        <div className="bg-white/80 rounded-xl p-1.5 border border-purple-100 inline-flex flex-wrap gap-1">
          {SUB_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => state.setMainTab(tab.id)}
              className={cn(
                'px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors',
                state.mainTab === tab.id
                  ? 'bg-[#4A1D59] text-white shadow-2xs'
                  : 'text-gray-600 hover:bg-purple-50 hover:text-[#4A1D59]'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <PreSalesLeadsStats items={TL_REVISIT_STATS} />

        {state.mainTab === 'all-revisit' ? (
          <div className="space-y-3">
            {state.activeFilterChips.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {state.activeFilterChips.map(({ key, value }) => (
                  <button
                    key={`${key}-${value}`}
                    type="button"
                    onClick={() => state.toggleFilterOption(key, value)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE6FA] text-[#4A1D59] text-xs font-semibold hover:bg-[#E2D4F5] transition-colors"
                  >
                    <span>{value}</span>
                    <X className="w-3 h-3" />
                  </button>
                ))}
              </div>
            )}

            <section className="md:bg-white md:rounded-2xl md:border md:border-gray-100 md:shadow-2xs pb-3 space-y-3">
              <TlRevisitToolbar
                activeTab={state.activeStatusTab}
                onSelectTab={state.setActiveStatusTab}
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

              <TlRevisitTable
                records={state.filteredRevisits}
                visibleColumns={state.visibleColumns}
                onRevisitAction={state.handleRevisitAction}
                onRowClick={state.openRevisitOverview}
                onOpenCostSheet={state.openCostSheet}
                onDownloadCostSheet={state.downloadCostSheetSummary}
              />

              <TlRevisitMobileCards
                records={state.filteredRevisits}
                onRevisitAction={state.handleRevisitAction}
                onCardClick={state.openRevisitOverview}
                onOpenCostSheet={state.openCostSheet}
              />
            </section>
          </div>
        ) : (
          <TlRevisitReportTab />
        )}
      </div>

      <TlCostSheetModal
        isOpen={state.isCostSheetOpen}
        onClose={state.closeCostSheet}
        lead={state.costSheetLead}
      />

      <LeadPreviewPanel
        isOpen={state.isPreviewOpen}
        onClose={state.closePreview}
        lead={state.selectedLead}
        defaultTab={state.previewTab}
        openChatView={state.openChatView}
        sourceContext="revisit"
        basePath="/tl/projects"
        enableReassign
        onDeleteLead={state.deletePreviewRevisit}
      />
    </TlLayout>
  );
};

export default TlProjectsRevisitPage;

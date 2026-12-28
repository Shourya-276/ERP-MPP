import LeadPreviewPanel from '@/features/sales/components/LeadPreviewPanel';
import PreSalesLeadMobileCards from '@/features/presales/components/leads/PreSalesLeadMobileCards';
import PreSalesLeadsStats from '@/features/presales/components/leads/PreSalesLeadsStats';
import PreSalesLeadsTable from '@/features/presales/components/leads/PreSalesLeadsTable';
import PreSalesLeadsToolbar from '@/features/presales/components/leads/PreSalesLeadsToolbar';
import TlCancellationBanner from '@/features/tl/components/TlCancellationBanner';
import TlLayout from '@/features/tl/components/TlLayout';
import TlLeadReportTab from '@/features/tl/components/TlLeadReportTab';
import TlSimpleLeadTable from '@/features/tl/components/TlSimpleLeadTable';
import {
  TL_LEADS_STATS,
  type TlLeadsMainTab,
} from '@/features/tl/constants/tlLeads.constants';
import { useTlLeads } from '@/features/tl/hooks/useTlLeads';
import { cn } from '@/lib/utils';

const SUB_TABS: Array<{ id: TlLeadsMainTab; label: string }> = [
  { id: 'basket', label: 'Lead Basket' },
  { id: 'deleted', label: 'Deleted Leads' },
  { id: 'report', label: 'Lead Report' },
];

const TlProjectsLeadsPage = () => {
  const state = useTlLeads();
  const activeTabLabel =
    SUB_TABS.find((t) => t.id === state.mainTab)?.label ?? 'Lead Basket';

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
          <span>Leads</span>
          <span>&gt;</span>
          <span className="text-[#1E142D] font-bold">{activeTabLabel}</span>
        </div>

        {/* Sub-Tabs Strip */}
        <div className="bg-white/80 rounded-xl p-1.5 border border-purple-100 inline-flex flex-wrap gap-1">
          {SUB_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                state.setMainTab(tab.id);
                if (tab.id !== 'basket') state.setReviewExpanded(false);
              }}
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

        <PreSalesLeadsStats items={TL_LEADS_STATS} />

        {state.mainTab === 'basket' && (
          <div className="space-y-4">
            <TlCancellationBanner
              cancelledCount={state.filteredCancelled.length || 34}
              reviewExpanded={state.reviewExpanded}
              onToggleReview={() => state.setReviewExpanded((prev) => !prev)}
              onAddLead={state.addLead}
            />

            {state.reviewExpanded ? (
              <TlSimpleLeadTable
                title="Cancelled Leads"
                leads={state.filteredCancelled}
                searchQuery={state.tableSearch}
                onSearchChange={state.setTableSearch}
                visibleColumns={state.visibleColumns}
                onToggleColumn={state.toggleColumn}
                onClearColumns={state.clearColumns}
                onSelectAllColumns={state.selectAllColumns}
                filters={state.filters}
                onChangeFilter={state.changeFilter}
                onResetFilters={state.resetFilters}
                onDownloadExcel={() =>
                  state.downloadExcel(state.filteredCancelled, 'tl-cancelled-leads.csv')
                }
                onRowClick={state.openLeadOverview}
                actionLabel="Approve"
                onRowAction={state.approveCancelledLead}
                accentBorder
              />
            ) : (
              <section className="md:bg-white md:rounded-2xl md:border md:border-gray-100 md:shadow-2xs pb-3 space-y-3">
                <PreSalesLeadsToolbar
                  activeTab={state.activeStatusTab}
                  onSelectTab={state.setActiveStatusTab}
                  searchQuery={state.tableSearch}
                  onSearchChange={state.setTableSearch}
                  visibleColumns={state.visibleColumns}
                  onToggleColumn={state.toggleColumn}
                  onClearColumns={state.clearColumns}
                  onSelectAllColumns={state.selectAllColumns}
                  filters={state.filters}
                  onChangeFilter={state.changeFilter}
                  onResetFilters={state.resetFilters}
                  onDownloadExcel={() =>
                    state.downloadExcel(state.filteredBasket, 'tl-lead-basket.csv')
                  }
                />

                <PreSalesLeadsTable
                  leads={state.filteredBasket}
                  visibleColumns={state.visibleColumns}
                  onLeadAction={state.handleLeadAction}
                  onRowClick={state.openLeadOverview}
                  showDelete
                />

                <PreSalesLeadMobileCards
                  leads={state.filteredBasket}
                  onLeadAction={state.handleLeadAction}
                  onCardClick={state.openLeadOverview}
                  showDelete
                />
              </section>
            )}
          </div>
        )}

        {state.mainTab === 'deleted' && (
          <TlSimpleLeadTable
            title="Deleted Leads"
            leads={state.filteredDeleted}
            searchQuery={state.tableSearch}
            onSearchChange={state.setTableSearch}
            visibleColumns={state.visibleColumns}
            onToggleColumn={state.toggleColumn}
            onClearColumns={state.clearColumns}
            onSelectAllColumns={state.selectAllColumns}
            filters={state.filters}
            onChangeFilter={state.changeFilter}
            onResetFilters={state.resetFilters}
            onDownloadExcel={() =>
              state.downloadExcel(state.filteredDeleted, 'tl-deleted-leads.csv')
            }
            onRowClick={state.openLeadOverview}
            actionLabel="Restore"
            onRowAction={state.restoreDeletedLead}
          />
        )}

        {state.mainTab === 'report' && <TlLeadReportTab />}
      </div>

      <LeadPreviewPanel
        isOpen={state.isPreviewOpen}
        onClose={state.closePreview}
        lead={state.selectedLead}
        defaultTab={state.previewTab}
        openChatView={state.openChatView}
        sourceContext="tl-leads"
        basePath="/tl/projects"
        enableReassign
        onDeleteLead={state.deletePreviewLead}
      />
    </TlLayout>
  );
};

export default TlProjectsLeadsPage;

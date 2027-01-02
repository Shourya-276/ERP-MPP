import { X } from 'lucide-react';
import LeadPreviewPanel from '@/features/sales/components/LeadPreviewPanel';
import TlLayout from '@/features/tl/components/TlLayout';
import TlCommentsModal from '@/features/tl/components/inventory/TlCommentsModal';
import TlPaymentReceiptsModal from '@/features/tl/components/inventory/TlPaymentReceiptsModal';
import TlPaymentMobileCards from '@/features/tl/components/payment/TlPaymentMobileCards';
import TlPaymentStatsAndBanner from '@/features/tl/components/payment/TlPaymentStatsAndBanner';
import TlPaymentTable from '@/features/tl/components/payment/TlPaymentTable';
import TlPaymentToolbar from '@/features/tl/components/payment/TlPaymentToolbar';
import { useTlPayment } from '@/features/tl/hooks/useTlPayment';
import { cn } from '@/lib/utils';

const TlProjectsPaymentPage = () => {
  const state = useTlPayment();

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
          <span className="text-[#1E142D] font-bold">Payment</span>
        </div>

        <TlPaymentStatsAndBanner
          pendingCount={state.pendingCount}
          isReviewMode={state.isReviewMode}
          onToggleReview={state.toggleReviewMode}
        />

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

        <section
          className={cn(
            'md:bg-white md:rounded-2xl md:border md:shadow-2xs pb-3 space-y-3',
            state.isReviewMode ? 'md:border-[#FF9980]' : 'md:border-gray-100'
          )}
        >
          <TlPaymentToolbar
            isReviewMode={state.isReviewMode}
            searchQuery={state.tableSearch}
            onSearchChange={state.setTableSearch}
            visibleColumns={state.visibleColumns}
            onToggleColumn={state.toggleColumn}
            onClearColumns={state.clearColumns}
            onSelectAllColumns={state.selectAllColumns}
            filters={state.filters}
            onToggleFilterOption={state.toggleFilterOption}
            onResetFilters={state.resetFilters}
            selectedDay={state.selectedDay}
            onSelectDay={state.setSelectedDay}
            onDownloadExcel={state.downloadExcel}
          />

          <TlPaymentTable
            records={state.filteredRecords}
            isReviewMode={state.isReviewMode}
            visibleColumns={state.visibleColumns}
            onRowClick={state.openOverview}
            onAction={state.handleRowAction}
          />

          <TlPaymentMobileCards
            records={state.filteredRecords}
            isReviewMode={state.isReviewMode}
            onCardClick={state.openOverview}
            onAction={state.handleRowAction}
          />
        </section>
      </div>

      <TlCommentsModal
        isOpen={Boolean(state.commentsUnit)}
        onClose={state.closeComments}
        unit={state.commentsUnit}
        comments={state.comments}
        onAddComment={state.addComment}
        onDeleteComment={state.deleteComment}
      />

      <TlPaymentReceiptsModal
        isOpen={Boolean(state.historyUnit)}
        onClose={state.closeHistory}
        unit={state.historyUnit}
      />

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

export default TlProjectsPaymentPage;

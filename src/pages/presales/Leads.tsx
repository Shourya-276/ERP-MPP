import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload } from 'lucide-react';
import LeadPreviewPanel from '@/features/sales/components/LeadPreviewPanel';
import PreSalesLayout from '@/features/presales/components/PreSalesLayout';
import PreSalesLeadsStats from '@/features/presales/components/leads/PreSalesLeadsStats';
import PreSalesLeadsToolbar from '@/features/presales/components/leads/PreSalesLeadsToolbar';
import PreSalesLeadsTable from '@/features/presales/components/leads/PreSalesLeadsTable';
import PreSalesLeadMobileCards from '@/features/presales/components/leads/PreSalesLeadMobileCards';
import { PRESALES_LEADS_STATS } from '@/features/presales/constants/presalesLeads.constants';
import { usePreSalesLeads } from '@/features/presales/hooks/usePreSalesLeads';
import type { PreSalesNavId } from '@/features/presales/types/presales.types';
import { PRESALES_NAV_ROUTES } from '@/features/presales/utils/presales.utils';

const PreSalesLeadsPage = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const state = usePreSalesLeads();

  const handleSelectNav = (id: PreSalesNavId) => {
    const targetRoute = PRESALES_NAV_ROUTES[id];
    if (targetRoute && id !== 'leads') {
      navigate(targetRoute);
    }
  };

  return (
    <PreSalesLayout
      activeNav="leads"
      onSelectNav={handleSelectNav}
      searchQuery={state.headerSearch}
      onSearchChange={state.setHeaderSearch}
    >
      <div className="space-y-4">
        <h1 className="text-xl sm:text-[22px] font-bold text-[#1E142D]">Leads</h1>

        <PreSalesLeadsStats items={PRESALES_LEADS_STATS} />

        <div className="hidden md:flex justify-end">
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.xlsx,.xls"
            className="hidden"
            onChange={state.uploadFile}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="h-9 px-3.5 rounded-lg border border-[#E2D4F0] bg-white hover:bg-[#FAF7FD] text-sm font-semibold text-[#60337C] inline-flex items-center gap-1.5 shadow-2xs transition-colors"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Excel Data</span>
          </button>
        </div>

        <section className="md:bg-white md:rounded-2xl md:border md:border-gray-100 md:shadow-2xs pb-3 space-y-3">
          <PreSalesLeadsToolbar
            activeTab={state.activeTab}
            onSelectTab={state.setActiveTab}
            searchQuery={state.tableSearch}
            onSearchChange={state.setTableSearch}
            visibleColumns={state.visibleColumns}
            onToggleColumn={state.toggleColumn}
            onClearColumns={state.clearColumns}
            onSelectAllColumns={state.selectAllColumns}
            filters={state.filters}
            onChangeFilter={state.changeFilter}
            onResetFilters={state.resetFilters}
            onDownloadExcel={state.downloadExcel}
          />

          <PreSalesLeadsTable
            leads={state.filteredLeads}
            visibleColumns={state.visibleColumns}
            onLeadAction={state.handleLeadAction}
            onRowClick={state.openLeadOverview}
          />

          <PreSalesLeadMobileCards
            leads={state.filteredLeads}
            onLeadAction={state.handleLeadAction}
          />
        </section>
      </div>

      <LeadPreviewPanel
        isOpen={state.isPreviewOpen}
        onClose={state.closePreview}
        lead={state.selectedLead}
        defaultTab={state.previewTab}
        openChatView={state.openChatView}
        sourceContext="leads"
        basePath="/presales"
      />
    </PreSalesLayout>
  );
};

export default PreSalesLeadsPage;

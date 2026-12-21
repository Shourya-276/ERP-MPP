import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload } from 'lucide-react';
import { toast } from 'sonner';
import PreSalesLayout from '@/features/presales/components/PreSalesLayout';
import PreSalesLeadsStats from '@/features/presales/components/leads/PreSalesLeadsStats';
import PreSalesLeadsToolbar from '@/features/presales/components/leads/PreSalesLeadsToolbar';
import PreSalesLeadsTable from '@/features/presales/components/leads/PreSalesLeadsTable';
import PreSalesLeadMobileCards from '@/features/presales/components/leads/PreSalesLeadMobileCards';
import {
  COLUMN_MODIFIER_OPTIONS,
  DEFAULT_VISIBLE_LEAD_COLUMNS,
  EMPTY_LEAD_FILTERS,
  INITIAL_PRESALES_LEADS,
  PRESALES_LEADS_STATS,
} from '@/features/presales/constants/presalesLeads.constants';
import type { PreSalesNavId } from '@/features/presales/types/presales.types';
import type {
  LeadFilterSectionKey,
  LeadStatusTabId,
  PreSalesLeadColumnId,
  PreSalesLeadFilterState,
  PreSalesLeadRecord,
} from '@/features/presales/types/presalesLeads.types';
import {
  buildLeadsCsv,
  filterPreSalesLeads,
  parseCsvToLeads,
} from '@/features/presales/utils/presalesLeads.utils';
import {
  downloadCsvFile,
  PRESALES_NAV_ROUTES,
} from '@/features/presales/utils/presales.utils';

const PreSalesLeadsPage = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [leads, setLeads] = useState<PreSalesLeadRecord[]>(INITIAL_PRESALES_LEADS);
  const [activeTab, setActiveTab] = useState<LeadStatusTabId>('all');
  const [headerSearch, setHeaderSearch] = useState('');
  const [tableSearch, setTableSearch] = useState('');
  const [visibleColumns, setVisibleColumns] = useState<PreSalesLeadColumnId[]>(
    DEFAULT_VISIBLE_LEAD_COLUMNS
  );
  const [filters, setFilters] = useState<PreSalesLeadFilterState>(EMPTY_LEAD_FILTERS);

  const combinedSearch = tableSearch || headerSearch;

  const filteredLeads = useMemo(
    () => filterPreSalesLeads(leads, activeTab, combinedSearch, filters),
    [leads, activeTab, combinedSearch, filters]
  );

  const handleSelectNav = (id: PreSalesNavId) => {
    const targetRoute = PRESALES_NAV_ROUTES[id];
    if (targetRoute && id !== 'leads') {
      navigate(targetRoute);
    }
  };

  const handleToggleColumn = (colId: PreSalesLeadColumnId) => {
    setVisibleColumns((prev) =>
      prev.includes(colId) ? prev.filter((id) => id !== colId) : [...prev, colId]
    );
  };

  const handleFilterChange = (key: LeadFilterSectionKey, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleDownloadExcel = () => {
    downloadCsvFile(buildLeadsCsv(filteredLeads), 'presales-leads.csv');
    toast.success(`Downloaded ${filteredLeads.length} lead records.`);
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.name.toLowerCase().endsWith('.csv')) {
      const reader = new FileReader();
      reader.onload = () => {
        const text = typeof reader.result === 'string' ? reader.result : '';
        const imported = parseCsvToLeads(text, leads.length);
        if (imported.length > 0) {
          setLeads((prev) => [...imported, ...prev]);
          toast.success(`Imported ${imported.length} leads from ${file.name}.`);
        } else {
          toast.info(`No rows found in ${file.name}.`);
        }
      };
      reader.readAsText(file);
    } else {
      toast.success(`Selected ${file.name} for Excel upload.`);
    }
    e.target.value = '';
  };

  const handleLeadAction = (action: string, lead: PreSalesLeadRecord) => {
    toast.info(`${action} action for ${lead.leadName} (${lead.id})`);
  };

  return (
    <PreSalesLayout
      activeNav="leads"
      onSelectNav={handleSelectNav}
      searchQuery={headerSearch}
      onSearchChange={setHeaderSearch}
    >
      <div className="space-y-4">
        <h1 className="text-lg sm:text-xl font-bold text-[#1E142D]">Leads</h1>

        <PreSalesLeadsStats items={PRESALES_LEADS_STATS} />

        <div className="hidden md:flex justify-end">
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.xlsx,.xls"
            className="hidden"
            onChange={handleFileUpload}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="h-9 px-3.5 rounded-lg border border-[#E2D4F0] bg-white hover:bg-[#FAF7FD] text-xs font-semibold text-[#60337C] inline-flex items-center gap-1.5 shadow-2xs transition-colors"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Excel Data</span>
          </button>
        </div>

        <section className="md:bg-white md:rounded-2xl md:border md:border-gray-100 md:shadow-2xs pb-3 space-y-3">
          <PreSalesLeadsToolbar
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            searchQuery={tableSearch}
            onSearchChange={setTableSearch}
            visibleColumns={visibleColumns}
            onToggleColumn={handleToggleColumn}
            onClearColumns={() => setVisibleColumns([])}
            onSelectAllColumns={() =>
              setVisibleColumns(COLUMN_MODIFIER_OPTIONS.map((c) => c.id))
            }
            filters={filters}
            onChangeFilter={handleFilterChange}
            onResetFilters={() => setFilters(EMPTY_LEAD_FILTERS)}
            onDownloadExcel={handleDownloadExcel}
          />

          <PreSalesLeadsTable
            leads={filteredLeads}
            visibleColumns={visibleColumns}
            onLeadAction={handleLeadAction}
          />

          <PreSalesLeadMobileCards
            leads={filteredLeads}
            onLeadAction={handleLeadAction}
          />
        </section>
      </div>
    </PreSalesLayout>
  );
};

export default PreSalesLeadsPage;

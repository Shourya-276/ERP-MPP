import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import LeadPreviewPanel from '@/features/sales/components/LeadPreviewPanel';
import { EMPTY_LEAD_FILTERS } from '../../constants/presalesLeads.constants';
import {
  DEFAULT_VISIBLE_REVISIT_COLUMNS,
  INITIAL_PRESALES_REVISITS,
  REVISIT_COLUMN_OPTIONS,
} from '../../constants/presalesRevisit.constants';
import { usePreSalesPreviewActions } from '../../hooks/usePreSalesPreviewActions';
import type {
  LeadFilterSectionKey,
  PreSalesLeadFilterState,
} from '../../types/presalesLeads.types';
import type {
  PreSalesRevisitRecord,
  RevisitColumnId,
  RevisitTabId,
} from '../../types/presalesRevisit.types';
import { downloadCsvFile } from '../../utils/presales.utils';
import {
  buildRevisitsCsv,
  filterRevisits,
  toRevisitPreviewLead,
} from '../../utils/presalesRevisit.utils';
import RevisitMobileCards from './RevisitMobileCards';
import RevisitTable from './RevisitTable';
import RevisitToolbar from './RevisitToolbar';

interface RevisitSectionProps {
  headerSearch?: string;
}

const getRevisitPreviewMeta = (record: PreSalesRevisitRecord) => ({
  editId: record.srNo.replace('#', ''),
  displayName: record.clientName,
  phone: record.contactNumber,
});

const RevisitSection = ({ headerSearch = '' }: RevisitSectionProps) => {
  const [activeTab, setActiveTab] = useState<RevisitTabId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleColumns, setVisibleColumns] = useState<RevisitColumnId[]>(
    DEFAULT_VISIBLE_REVISIT_COLUMNS
  );
  const [filters, setFilters] =
    useState<PreSalesLeadFilterState>(EMPTY_LEAD_FILTERS);

  const combinedSearch = searchQuery || headerSearch;

  const filteredRecords = useMemo(
    () =>
      filterRevisits(
        INITIAL_PRESALES_REVISITS,
        activeTab,
        combinedSearch,
        filters
      ),
    [activeTab, combinedSearch, filters]
  );

  const preview = usePreSalesPreviewActions({
    records: INITIAL_PRESALES_REVISITS,
    toPreview: toRevisitPreviewLead,
    getMeta: getRevisitPreviewMeta,
  });

  const handleToggleColumn = (colId: RevisitColumnId) => {
    setVisibleColumns((prev) =>
      prev.includes(colId)
        ? prev.filter((id) => id !== colId)
        : [...prev, colId]
    );
  };

  const handleFilterChange = (key: LeadFilterSectionKey, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleDownloadExcel = () => {
    downloadCsvFile(buildRevisitsCsv(filteredRecords), 'presales-revisits.csv');
    toast.success(`Downloaded ${filteredRecords.length} revisit records.`);
  };

  return (
    <section className="md:bg-white md:rounded-2xl md:border md:border-gray-100 md:shadow-2xs pb-3 space-y-3">
      <RevisitToolbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        visibleColumns={visibleColumns}
        onToggleColumn={handleToggleColumn}
        onClearColumns={() => setVisibleColumns([])}
        onSelectAllColumns={() =>
          setVisibleColumns(REVISIT_COLUMN_OPTIONS.map((c) => c.id))
        }
        filters={filters}
        onChangeFilter={handleFilterChange}
        onResetFilters={() => setFilters(EMPTY_LEAD_FILTERS)}
        onDownloadExcel={handleDownloadExcel}
      />

      <RevisitTable
        records={filteredRecords}
        visibleColumns={visibleColumns}
        onRevisitAction={preview.handleAction}
        onRowClick={preview.openOverview}
      />

      <RevisitMobileCards
        records={filteredRecords}
        onRevisitAction={preview.handleAction}
        onCardClick={preview.openOverview}
      />

      <LeadPreviewPanel
        isOpen={preview.isPreviewOpen}
        onClose={preview.closePreview}
        lead={preview.selectedLead}
        defaultTab={preview.previewTab}
        openChatView={preview.openChatView}
        sourceContext="revisit"
        basePath="/presales"
      />
    </section>
  );
};

export default RevisitSection;

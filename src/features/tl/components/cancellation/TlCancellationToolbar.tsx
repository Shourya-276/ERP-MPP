import { Download, Search } from 'lucide-react';
import PreSalesColumnModifierPopover from '@/features/presales/components/leads/PreSalesColumnModifierPopover';
import PreSalesTableSearch from '@/features/presales/components/PreSalesTableSearch';
import SiteVisitFilterPopover from '@/features/presales/components/site-visit/SiteVisitFilterPopover';
import type {
  SiteVisitFilterKey,
  SiteVisitFilterState,
} from '@/features/presales/types/presalesSiteVisit.types';
import {
  CANCELLATION_COLUMN_OPTIONS,
  type CancellationColumnId,
} from '../../constants/tlCancellation.constants';

interface TlCancellationToolbarProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  visibleColumns: CancellationColumnId[];
  onToggleColumn: (col: CancellationColumnId) => void;
  onClearColumns: () => void;
  onSelectAllColumns: () => void;
  filters: SiteVisitFilterState;
  onToggleFilterOption: (key: SiteVisitFilterKey, option: string) => void;
  onResetFilters: () => void;
  onDownloadExcel: () => void;
}

const TlCancellationToolbar = (props: TlCancellationToolbarProps) => {
  return (
    <div className="space-y-3">
      <div className="hidden md:block pt-4 px-5 space-y-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-[#1E142D] shrink-0">Cancelled Leads</h2>
          <PreSalesTableSearch value={props.searchQuery} onChange={props.onSearchChange} />
        </div>

        <div className="flex items-center justify-end gap-2">
          <PreSalesColumnModifierPopover
            visibleColumns={props.visibleColumns}
            onToggleColumn={props.onToggleColumn}
            onClearAll={props.onClearColumns}
            onSelectAll={props.onSelectAllColumns}
            options={CANCELLATION_COLUMN_OPTIONS}
          />
          <SiteVisitFilterPopover
            filters={props.filters}
            onToggleFilterOption={props.onToggleFilterOption}
            onResetFilters={props.onResetFilters}
          />
          <button
            type="button"
            onClick={props.onDownloadExcel}
            className="h-9 px-3.5 rounded-lg border border-[#E2D4F0] bg-[#FAF7FD] hover:bg-[#F3EBF9] text-sm font-semibold text-[#60337C] inline-flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Excel</span>
          </button>
        </div>
      </div>

      <div className="md:hidden space-y-2.5">
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={props.searchQuery}
            onChange={(e) => props.onSearchChange(e.target.value)}
            placeholder="Search by Lead Name, Lead ID"
            className="w-full h-10 pl-9 pr-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 placeholder:text-gray-400"
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <PreSalesColumnModifierPopover
            visibleColumns={props.visibleColumns}
            onToggleColumn={props.onToggleColumn}
            onClearAll={props.onClearColumns}
            onSelectAll={props.onSelectAllColumns}
            options={CANCELLATION_COLUMN_OPTIONS}
          />
          <SiteVisitFilterPopover
            filters={props.filters}
            onToggleFilterOption={props.onToggleFilterOption}
            onResetFilters={props.onResetFilters}
          />
        </div>
        <button
          type="button"
          onClick={props.onDownloadExcel}
          className="w-full h-10 rounded-xl bg-[#60337C] hover:bg-[#4E2866] text-white text-sm font-semibold inline-flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4" />
          <span>Download Excel</span>
        </button>
      </div>
    </div>
  );
};

export default TlCancellationToolbar;

import { Download, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import PreSalesColumnModifierPopover from '@/features/presales/components/leads/PreSalesColumnModifierPopover';
import PreSalesTableSearch from '@/features/presales/components/PreSalesTableSearch';
import SiteVisitFilterPopover from '@/features/presales/components/site-visit/SiteVisitFilterPopover';
import { REVISIT_COLUMN_OPTIONS } from '@/features/presales/constants/presalesRevisit.constants';
import type { RevisitColumnId } from '@/features/presales/types/presalesRevisit.types';
import type {
  SiteVisitFilterKey,
  SiteVisitFilterState,
  SiteVisitTabId,
} from '@/features/presales/types/presalesSiteVisit.types';
import { TL_REVISIT_STATUS_TABS } from '../constants/tlRevisit.constants';

interface TlRevisitToolbarProps {
  activeTab: SiteVisitTabId;
  onSelectTab: (tab: SiteVisitTabId) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  visibleColumns: RevisitColumnId[];
  onToggleColumn: (col: RevisitColumnId) => void;
  onClearColumns: () => void;
  onSelectAllColumns: () => void;
  filters: SiteVisitFilterState;
  onToggleFilterOption: (key: SiteVisitFilterKey, option: string) => void;
  onResetFilters: () => void;
  onDownloadExcel: () => void;
}

const TlRevisitToolbar = ({
  activeTab,
  onSelectTab,
  searchQuery,
  onSearchChange,
  visibleColumns,
  onToggleColumn,
  onClearColumns,
  onSelectAllColumns,
  filters,
  onToggleFilterOption,
  onResetFilters,
  onDownloadExcel,
}: TlRevisitToolbarProps) => {
  return (
    <div className="space-y-3">
      <div className="hidden md:block relative pt-4 px-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-[#1E142D] shrink-0">
            Revisit Table
          </h2>

          <PreSalesTableSearch value={searchQuery} onChange={onSearchChange} />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 overflow-x-auto no-scrollbar">
            {TL_REVISIT_STATUS_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={cn(
                    'pb-2 text-sm font-semibold relative transition-colors whitespace-nowrap',
                    isSelected
                      ? 'text-[#1E142D] font-bold'
                      : 'text-gray-400 hover:text-gray-700'
                  )}
                >
                  {tab.label}
                  <span
                    className={cn(
                      'absolute left-0 right-0 bottom-0 h-[3px] rounded-full transition-opacity',
                      tab.underlineClass,
                      isSelected ? 'opacity-100' : 'opacity-70'
                    )}
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <PreSalesColumnModifierPopover
              visibleColumns={visibleColumns}
              onToggleColumn={onToggleColumn}
              onClearAll={onClearColumns}
              onSelectAll={onSelectAllColumns}
              options={REVISIT_COLUMN_OPTIONS}
            />
            <SiteVisitFilterPopover
              filters={filters}
              onToggleFilterOption={onToggleFilterOption}
              onResetFilters={onResetFilters}
            />
            <button
              type="button"
              onClick={onDownloadExcel}
              className="h-9 px-3.5 rounded-lg border border-[#E2D4F0] bg-[#FAF7FD] hover:bg-[#F3EBF9] text-sm font-semibold text-[#60337C] inline-flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Excel</span>
            </button>
          </div>
        </div>
      </div>

      <div className="md:hidden space-y-2.5">
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            aria-label="Search by Lead Name or Lead ID"
            placeholder="Search by Lead Name or Lead ID"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full h-10 pl-9 pr-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <PreSalesColumnModifierPopover
            visibleColumns={visibleColumns}
            onToggleColumn={onToggleColumn}
            onClearAll={onClearColumns}
            onSelectAll={onSelectAllColumns}
            options={REVISIT_COLUMN_OPTIONS}
          />
          <SiteVisitFilterPopover
            filters={filters}
            onToggleFilterOption={onToggleFilterOption}
            onResetFilters={onResetFilters}
          />
        </div>

        <button
          type="button"
          onClick={onDownloadExcel}
          className="w-full h-10 rounded-xl bg-[#60337C] hover:bg-[#4E2866] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-xs transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>Download Excel</span>
        </button>

        <div className="flex items-center gap-3 overflow-x-auto pt-1 no-scrollbar">
          {TL_REVISIT_STATUS_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={cn(
                  'pb-1.5 text-[13px] font-semibold relative whitespace-nowrap shrink-0',
                  isSelected ? 'text-[#1E142D] font-bold' : 'text-gray-400'
                )}
              >
                {tab.label}
                {isSelected && (
                  <span
                    className={cn(
                      'absolute left-0 right-0 bottom-0 h-0.5 rounded-full',
                      tab.underlineClass
                    )}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TlRevisitToolbar;

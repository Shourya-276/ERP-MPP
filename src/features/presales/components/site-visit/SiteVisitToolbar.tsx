import { Download, Search } from 'lucide-react';
import catIllustration from '@/assets/cat.png';
import { cn } from '@/lib/utils';
import {
  SITE_VISIT_COLUMN_OPTIONS,
  SITE_VISIT_STATUS_TABS,
} from '@/features/presales/constants/presalesSiteVisit.constants';
import type {
  SiteVisitColumnId,
  SiteVisitFilterKey,
  SiteVisitFilterState,
  SiteVisitTabId,
} from '@/features/presales/types/presalesSiteVisit.types';
import PreSalesColumnModifierPopover from '@/features/presales/components/leads/PreSalesColumnModifierPopover';
import SiteVisitFilterPopover from './SiteVisitFilterPopover';

interface SiteVisitToolbarProps {
  activeTab: SiteVisitTabId;
  onSelectTab: (tab: SiteVisitTabId) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  visibleColumns: SiteVisitColumnId[];
  onToggleColumn: (col: SiteVisitColumnId) => void;
  onClearColumns: () => void;
  onSelectAllColumns: () => void;
  filters: SiteVisitFilterState;
  onToggleFilterOption: (key: SiteVisitFilterKey, option: string) => void;
  onResetFilters: () => void;
  onDownloadExcel: () => void;
}

const SiteVisitToolbar = ({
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
}: SiteVisitToolbarProps) => {
  return (
    <div className="space-y-3">
      <div className="hidden md:block relative pt-4 px-5">
         <img
          src={catIllustration}
          alt="Pre-Sales cat mascot"
          className="w-12 h-40 cat-illustration object-contain absolute -top-16 left-[120px] lg:left-[660px] pointer-events-none select-none z-10"
        />

        <div className="flex items-center justify-between gap-4">
          <h2 className="text-base font-bold text-[#1E142D] shrink-0">
            Site Visit
          </h2>

          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-gray-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              aria-label="Search by Lead Name, Lead ID"
              placeholder="Search by Lead Name, Lead ID"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full h-9 pl-4 pr-10 rounded-full border border-gray-200 bg-[#F8FAFC] text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 overflow-x-auto no-scrollbar">
            {SITE_VISIT_STATUS_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={cn(
                    'pb-2 text-xs font-semibold relative transition-colors whitespace-nowrap',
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
              options={SITE_VISIT_COLUMN_OPTIONS}
            />
            <SiteVisitFilterPopover
              filters={filters}
              onToggleFilterOption={onToggleFilterOption}
              onResetFilters={onResetFilters}
            />
            <button
              type="button"
              onClick={onDownloadExcel}
              className="h-9 px-3.5 rounded-lg border border-[#E2D4F0] bg-[#FAF7FD] hover:bg-[#F3EBF9] text-xs font-semibold text-[#60337C] inline-flex items-center gap-1.5 transition-colors"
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
            className="w-full h-10 pl-9 pr-3 rounded-xl border border-gray-200 bg-white text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <PreSalesColumnModifierPopover
            visibleColumns={visibleColumns}
            onToggleColumn={onToggleColumn}
            onClearAll={onClearColumns}
            onSelectAll={onSelectAllColumns}
            options={SITE_VISIT_COLUMN_OPTIONS}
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
          className="w-full h-10 rounded-xl bg-[#60337C] hover:bg-[#4E2866] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 shadow-xs transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>Download Excel</span>
        </button>

        <div className="flex items-center gap-3 overflow-x-auto pt-1 no-scrollbar">
          {SITE_VISIT_STATUS_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={cn(
                  'pb-1.5 text-[11px] font-semibold relative whitespace-nowrap shrink-0',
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

export default SiteVisitToolbar;

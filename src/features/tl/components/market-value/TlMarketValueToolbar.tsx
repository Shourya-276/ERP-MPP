import { useState } from 'react';
import { Check, Download, Filter, Minus, Plus, Search, X } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import PreSalesColumnModifierPopover from '@/features/presales/components/leads/PreSalesColumnModifierPopover';
import PreSalesTableSearch from '@/features/presales/components/PreSalesTableSearch';
import { cn } from '@/lib/utils';
import {
  MARKET_VALUE_COLUMN_OPTIONS,
  MARKET_VALUE_FILTER_SECTIONS,
  type MarketValueColumnId,
  type MarketValueFilterKey,
  type MarketValueFilterState,
} from '../../constants/tlMarketValue.constants';

interface TlMarketValueToolbarProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  visibleColumns: MarketValueColumnId[];
  onToggleColumn: (col: MarketValueColumnId) => void;
  onClearColumns: () => void;
  onSelectAllColumns: () => void;
  filters: MarketValueFilterState;
  onToggleFilterOption: (key: MarketValueFilterKey, option: string) => void;
  onResetFilters: () => void;
  onDownloadExcel: () => void;
}

const MarketValueFilterPopover = ({
  filters,
  onToggleFilterOption,
  onResetFilters,
}: {
  filters: MarketValueFilterState;
  onToggleFilterOption: (key: MarketValueFilterKey, option: string) => void;
  onResetFilters: () => void;
}) => {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<MarketValueFilterKey>('status');
  const activeCount = Object.values(filters).reduce((sum, list) => sum + list.length, 0);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="h-9 px-3 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-sm font-semibold text-gray-700 inline-flex items-center gap-1.5"
        >
          <Filter className="w-3.5 h-3.5 text-gray-600" />
          <span>Filter{activeCount > 0 ? ` (${activeCount})` : ''}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent side="bottom" align="end" sideOffset={6} className="w-64 p-3.5 rounded-2xl bg-white shadow-xl border border-gray-100 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-[#1E142D]">Filter</span>
          <div className="flex items-center gap-2">
            {activeCount > 0 && (
              <button type="button" onClick={onResetFilters} className="text-xs font-semibold text-[#60337C] hover:underline">
                Reset
              </button>
            )}
            <button type="button" aria-label="Close filter" onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-700">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          {MARKET_VALUE_FILTER_SECTIONS.map((section) => {
            const isExpanded = expanded === section.key;
            return (
              <div key={section.key} className="rounded-xl border border-gray-100 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setExpanded(section.key)}
                  className="w-full px-3 py-2 bg-gray-50 flex items-center justify-between text-xs font-bold text-[#1E142D]"
                >
                  <span>{section.label}</span>
                  {isExpanded ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                </button>
                {isExpanded && (
                  <div className="p-2 space-y-1 bg-white">
                    {section.options.map((opt) => {
                      const checked = filters[section.key].includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => onToggleFilterOption(section.key, opt)}
                          className="w-full px-1.5 py-1 rounded hover:bg-[#FAF7FD] flex items-center gap-2 text-left text-xs text-gray-700"
                        >
                          <span className={cn('w-4 h-4 rounded border flex items-center justify-center shrink-0', checked ? 'bg-[#4E2866] border-[#4E2866] text-white' : 'border-gray-300 bg-white')}>
                            {checked && <Check className="w-3 h-3 stroke-[3]" />}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
};

const TlMarketValueToolbar = ({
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
}: TlMarketValueToolbarProps) => {
  return (
    <div className="space-y-3">
      <div className="hidden md:block pt-4 px-5 space-y-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-[#1E142D] shrink-0">Market Value Table</h2>
          <PreSalesTableSearch value={searchQuery} onChange={onSearchChange} />
        </div>

        <div className="flex items-center justify-end gap-2">
          <PreSalesColumnModifierPopover
            visibleColumns={visibleColumns}
            onToggleColumn={onToggleColumn}
            onClearAll={onClearColumns}
            onSelectAll={onSelectAllColumns}
            options={MARKET_VALUE_COLUMN_OPTIONS}
          />
          <MarketValueFilterPopover
            filters={filters}
            onToggleFilterOption={onToggleFilterOption}
            onResetFilters={onResetFilters}
          />
          <button
            type="button"
            onClick={onDownloadExcel}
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
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by Lead Name, Lead ID"
            className="w-full h-10 pl-9 pr-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 placeholder:text-gray-400"
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <PreSalesColumnModifierPopover
            visibleColumns={visibleColumns}
            onToggleColumn={onToggleColumn}
            onClearAll={onClearColumns}
            onSelectAll={onSelectAllColumns}
            options={MARKET_VALUE_COLUMN_OPTIONS}
          />
          <MarketValueFilterPopover
            filters={filters}
            onToggleFilterOption={onToggleFilterOption}
            onResetFilters={onResetFilters}
          />
        </div>
        <button
          type="button"
          onClick={onDownloadExcel}
          className="w-full h-10 rounded-xl bg-[#60337C] hover:bg-[#4E2866] text-white text-sm font-semibold inline-flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4" />
          <span>Download Excel</span>
        </button>
      </div>
    </div>
  );
};

export default TlMarketValueToolbar;

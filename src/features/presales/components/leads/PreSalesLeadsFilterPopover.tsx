import { useState } from 'react';
import { Minus, Plus, SlidersHorizontal, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { LEAD_FILTER_SECTIONS } from '@/features/presales/constants/presalesLeads.constants';
import type {
  LeadFilterSectionKey,
  PreSalesLeadFilterState,
} from '@/features/presales/types/presalesLeads.types';

interface PreSalesLeadsFilterPopoverProps {
  filters: PreSalesLeadFilterState;
  onChangeFilter: (key: LeadFilterSectionKey, value: string) => void;
  onResetFilters: () => void;
}

const PreSalesLeadsFilterPopover = ({
  filters,
  onChangeFilter,
  onResetFilters,
}: PreSalesLeadsFilterPopoverProps) => {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<LeadFilterSectionKey | null>('location');

  const activeCount = Object.values(filters).filter(Boolean).length;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn(
            'h-9 px-3 rounded-lg border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors bg-white hover:bg-gray-50',
            activeCount > 0
              ? 'border-[#60337C] text-[#60337C]'
              : 'border-gray-200 text-gray-700'
          )}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Filter</span>
          {activeCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-[#60337C] text-white text-[10px] font-bold flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </button>
      </PopoverTrigger>

      <PopoverContent
        side="bottom"
        align="end"
        sideOffset={6}
        avoidCollisions={false}
        className="w-60 max-h-[min(420px,65vh)] overflow-y-auto p-3 rounded-2xl bg-white shadow-xl border border-gray-100"
      >
        <div className="flex items-center justify-between pb-2.5 border-b border-gray-100">
          <div className="flex items-center gap-1.5 text-xs font-bold text-gray-900">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filter</span>
          </div>
          <div className="flex items-center gap-2">
            {activeCount > 0 && (
              <button
                type="button"
                onClick={onResetFilters}
                className="text-[11px] font-semibold text-[#60337C] hover:underline"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              aria-label="Close filter menu"
              onClick={() => setOpen(false)}
              className="p-0.5 rounded text-gray-500 hover:bg-gray-100"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-2.5 space-y-2">
          {LEAD_FILTER_SECTIONS.map((section) => {
            const isOpen = expanded === section.key;
            const selectedValue = filters[section.key];

            return (
              <div key={section.key} className="space-y-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setExpanded((prev) =>
                      prev === section.key ? null : section.key
                    )
                  }
                  className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg bg-[#F1F3F5] text-xs font-bold text-gray-900 hover:bg-gray-200/70 transition-colors"
                >
                  <span>{section.label}</span>
                  {isOpen ? (
                    <Minus className="w-3.5 h-3.5 text-gray-600" />
                  ) : (
                    <Plus className="w-3.5 h-3.5 text-gray-600" />
                  )}
                </button>

                {isOpen && (
                  <div className="pl-2 pr-1 py-1 space-y-1.5">
                    {section.options.map((option) => {
                      const isSelected = selectedValue === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() =>
                            onChangeFilter(section.key, isSelected ? '' : option)
                          }
                          className="w-full flex items-center gap-2.5 text-left text-[11px] font-medium py-0.5 group"
                        >
                          <span
                            className={cn(
                              'w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0',
                              isSelected
                                ? 'border-[#60337C]'
                                : 'border-gray-400 group-hover:border-[#60337C]'
                            )}
                          >
                            {isSelected && (
                              <span className="w-2 h-2 rounded-full bg-[#60337C]" />
                            )}
                          </span>
                          <span
                            className={cn(
                              isSelected
                                ? 'text-[#60337C] font-semibold'
                                : 'text-gray-600 group-hover:text-gray-900'
                            )}
                          >
                            {option}
                          </span>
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

export default PreSalesLeadsFilterPopover;

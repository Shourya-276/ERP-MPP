import { useState } from 'react';
import { ChevronLeft, ChevronRight, Filter, Minus, Plus, X } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import {
  PAYMENT_FILTER_SECTIONS,
  type PaymentFilterState,
} from '../../constants/tlPayment.constants';

interface TlPaymentFilterPopoverProps {
  filters: PaymentFilterState;
  onSelectFilter: (key: keyof PaymentFilterState, val: string | number) => void;
  onResetFilters: () => void;
}

const SEP_2025_CELLS = [
  null, 1, 2, 3, 4, 5, 6,
  7, 8, 9, 10, 11, 12, 13,
  14, 15, 16, 17, 18, 19, 20,
  21, 22, 23, 24, 25, 26, 27,
  28, 29, 30,
];

const TlPaymentFilterPopover = ({
  filters,
  onSelectFilter,
  onResetFilters,
}: TlPaymentFilterPopoverProps) => {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string>('location');

  const activeCount = [
    filters.location,
    filters.age,
    filters.source,
    filters.budget,
    filters.dateRange,
    filters.projectName !== 'All Projects' ? filters.projectName : '',
  ].filter(Boolean).length;

  const pickDay = (day: number) => {
    if (day < filters.customFrom || filters.customFrom !== filters.customTo) {
      onSelectFilter('customFrom', day);
      onSelectFilter('customTo', day);
    } else {
      onSelectFilter('customTo', day);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="h-9 px-3 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-sm font-semibold text-gray-700 inline-flex items-center justify-center gap-1.5"
        >
          <Filter className="w-3.5 h-3.5 text-gray-600" />
          <span>Filter{activeCount > 0 ? ` (${activeCount})` : ''}</span>
        </button>
      </PopoverTrigger>

      <PopoverContent
        side="bottom"
        align="end"
        sideOffset={6}
        avoidCollisions={false}
        className="w-[290px] max-h-[min(480px,70vh)] overflow-y-auto p-3.5 rounded-2xl bg-white shadow-xl border border-gray-100 space-y-2"
      >
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-[#1E142D]">Filter</span>
          <div className="flex items-center gap-2">
            {activeCount > 0 && (
              <button
                type="button"
                onClick={onResetFilters}
                className="text-xs font-semibold text-[#60337C] hover:underline"
              >
                Reset
              </button>
            )}
            <button type="button" aria-label="Close filter" onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-700">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          {PAYMENT_FILTER_SECTIONS.map((sec) => {
            const isOpenSec = expanded === sec.key;
            const currentVal = filters[sec.key];

            return (
              <div key={sec.key} className="rounded-xl border border-gray-100 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setExpanded(isOpenSec ? '' : sec.key)}
                  className="w-full px-3 py-2 bg-gray-50 flex items-center justify-between text-xs font-bold text-[#1E142D]"
                >
                  <span>{sec.label}</span>
                  {isOpenSec ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                </button>

                {isOpenSec && (
                  <div className="p-2.5 space-y-1.5 bg-white">
                    {sec.options.map((opt) => {
                      const active = currentVal === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => onSelectFilter(sec.key, opt)}
                          className="w-full px-1 py-1 rounded hover:bg-[#FAF7FD] flex items-center gap-2 text-left text-xs text-gray-700"
                        >
                          <span
                            className={cn(
                              'w-4 h-4 rounded-full border flex items-center justify-center shrink-0',
                              active ? 'border-[#4E2866]' : 'border-gray-400'
                            )}
                          >
                            {active && <span className="w-2 h-2 rounded-full bg-[#4E2866]" />}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}

                    {sec.key === 'dateRange' && filters.dateRange === 'Custom Range' && (
                      <div className="mt-2 pt-2 border-t border-gray-100 space-y-2">
                        <div className="grid grid-cols-2 text-center text-[11px] border-b border-gray-100 pb-1.5">
                          <div className="border-r border-gray-100">
                            <p className="text-gray-400">From</p>
                            <p className="font-bold text-[#60337C]">{filters.customFrom} Sep 2025</p>
                          </div>
                          <div>
                            <p className="text-gray-400">To</p>
                            <p className="font-bold text-[#60337C]">{filters.customTo} Sep 2025</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-xs font-bold text-[#1E142D] px-1">
                          <ChevronLeft className="w-3.5 h-3.5 text-gray-500" />
                          <span>Sep 2025</span>
                          <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
                        </div>

                        <div className="grid grid-cols-7 gap-1 text-center text-[10px]">
                          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                            <span key={d} className="text-[#8B5CF6] font-semibold">{d}</span>
                          ))}
                          {SEP_2025_CELLS.map((day, i) => {
                            if (!day) return <span key={`e-${i}`} />;
                            const inRange = day >= filters.customFrom && day <= filters.customTo;
                            const isEnd = day === filters.customFrom || day === filters.customTo;
                            return (
                              <button
                                key={day}
                                type="button"
                                onClick={() => pickDay(day)}
                                className={cn(
                                  'h-6 rounded text-[11px] font-medium transition-colors',
                                  isEnd
                                    ? 'bg-[#60337C] text-white font-bold'
                                    : inRange
                                      ? 'bg-[#EFE6FA] text-[#4A1D59]'
                                      : 'text-gray-700 hover:bg-gray-100'
                                )}
                              >
                                {day}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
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

export default TlPaymentFilterPopover;

import { useState } from 'react';
import { Calendar as CalendarIcon, Check, ChevronLeft, ChevronRight, Filter, Minus, Plus, X } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { SITE_VISIT_FILTER_SECTIONS } from '@/features/presales/constants/presalesSiteVisit.constants';
import type {
  SiteVisitFilterKey,
  SiteVisitFilterState,
} from '@/features/presales/types/presalesSiteVisit.types';
import { cn } from '@/lib/utils';

interface TlPaymentFilterPopoverProps {
  filters: SiteVisitFilterState;
  onToggleFilterOption: (key: SiteVisitFilterKey, option: string) => void;
  onResetFilters: () => void;
  selectedDay: number;
  onSelectDay: (day: number) => void;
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
  onToggleFilterOption,
  onResetFilters,
  selectedDay,
  onSelectDay,
}: TlPaymentFilterPopoverProps) => {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string>('location');

  const activeCount = Object.values(filters).reduce((sum, list) => sum + list.length, 0);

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
        className="w-[280px] max-h-[min(460px,68vh)] overflow-y-auto p-3.5 rounded-2xl bg-white shadow-xl border border-gray-100 space-y-2"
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
          {SITE_VISIT_FILTER_SECTIONS.map((sec) => {
            const isOpenSec = expanded === sec.key;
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
                      const checked = filters[sec.key].includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => onToggleFilterOption(sec.key, opt)}
                          className="w-full px-1 py-1 rounded hover:bg-[#FAF7FD] flex items-center gap-2 text-left text-xs text-gray-700"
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

          <div className="rounded-xl border border-gray-100 overflow-hidden">
            <button
              type="button"
              onClick={() => setExpanded(expanded === 'calendar' ? '' : 'calendar')}
              className="w-full px-3 py-2 bg-gray-50 flex items-center justify-between text-xs font-bold text-[#1E142D]"
            >
              <span className="inline-flex items-center gap-1.5">
                <CalendarIcon className="w-3.5 h-3.5 text-[#60337C]" />
                <span>Calendar ({selectedDay} Sep 2025)</span>
              </span>
              {expanded === 'calendar' ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            </button>
            {expanded === 'calendar' && (
              <div className="p-3 space-y-2 bg-white">
                <p className="text-center text-xs font-bold text-[#60337C]">
                  {selectedDay} Sep 2025
                </p>
                <div className="flex items-center justify-between text-xs font-semibold text-[#1E142D] px-1">
                  <ChevronLeft className="w-3.5 h-3.5 text-gray-500" />
                  <span>Sep 2025</span>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-[10px]">
                  {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                    <span key={d} className="text-[#8B5CF6] font-semibold">{d}</span>
                  ))}
                  {SEP_2025_CELLS.map((day, idx) =>
                    day ? (
                      <button
                        key={day}
                        type="button"
                        onClick={() => onSelectDay(day)}
                        className={cn(
                          'h-6 rounded text-[11px] font-medium transition-colors',
                          selectedDay === day
                            ? 'bg-[#60337C] text-white font-bold'
                            : 'text-gray-700 hover:bg-gray-100'
                        )}
                      >
                        {day}
                      </button>
                    ) : (
                      <span key={`empty-${idx}`} />
                    )
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default TlPaymentFilterPopover;

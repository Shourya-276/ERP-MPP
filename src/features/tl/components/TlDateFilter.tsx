import { useState } from 'react';
import { Calendar as CalendarIcon, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

const DATE_PRESETS = [
  'Last 7 Days',
  'Last 30 Days',
  'Last 90 Days',
  'This Month',
  'Last Month',
  'This Year',
  'Lifetime',
  'Custom Range',
] as const;

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const TlDateFilter = () => {
  const [selectedPreset, setSelectedPreset] = useState<string>('Last 7 Days');
  const [showCalendar, setShowCalendar] = useState(false);
  const [month, setMonth] = useState(8);
  const [year, setYear] = useState(2025);
  const [startDay, setStartDay] = useState(9);
  const [endDay, setEndDay] = useState(13);

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const handleSelectDay = (day: number) => {
    if (day < startDay || startDay !== endDay) {
      setStartDay(day);
      setEndDay(day);
    } else {
      setEndDay(day);
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          title="Filter by Date"
          aria-label="Filter by Date"
          className="w-11 h-11 rounded-xl bg-[#EFE6FA] hover:bg-[#E4D5F7] text-[#60337C] flex items-center justify-center transition-colors shrink-0"
        >
          <CalendarIcon className="w-5 h-5" />
        </button>
      </PopoverTrigger>

      <PopoverContent align="end" sideOffset={6} className="w-auto p-0 border-none bg-transparent shadow-none">
        <div className="flex flex-col sm:flex-row gap-2 items-start">
          <div className="w-48 bg-white rounded-2xl border border-gray-100 shadow-xl py-2">
            {DATE_PRESETS.map((preset) => {
              const active = selectedPreset === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setSelectedPreset(preset);
                    setShowCalendar(preset === 'Custom Range');
                  }}
                  className="w-full px-3.5 py-2 flex items-center gap-2.5 text-xs font-medium text-gray-700 hover:bg-[#FAF7FD] text-left"
                >
                  <span
                    className={cn(
                      'w-4 h-4 rounded flex items-center justify-center border shrink-0',
                      active
                        ? 'bg-[#4E2866] border-[#4E2866] text-white'
                        : 'border-gray-300 bg-white'
                    )}
                  >
                    {active && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>
                  <span>{preset}</span>
                </button>
              );
            })}
          </div>

          {showCalendar && (
            <div className="w-64 bg-white rounded-2xl border border-gray-100 shadow-xl p-3.5 space-y-3">
              <div className="grid grid-cols-2 divide-x divide-gray-200 text-center pb-2 border-b border-gray-100">
                <div>
                  <p className="text-[10px] text-gray-400">From</p>
                  <p className="text-xs font-bold text-[#60337C]">
                    {startDay} {MONTHS[month]} {year}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400">To</p>
                  <p className="text-xs font-bold text-[#60337C]">
                    {endDay} {MONTHS[month]} {year}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-1">
                <button
                  type="button"
                  aria-label="Previous month"
                  onClick={() => setMonth((m) => (m === 0 ? 11 : m - 1))}
                  className="p-1 rounded hover:bg-gray-100 text-gray-600"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <div className="flex items-center gap-1.5">
                  <select
                    value={month}
                    onChange={(e) => setMonth(Number(e.target.value))}
                    className="text-xs font-semibold border border-gray-200 rounded px-1.5 py-0.5 bg-white"
                  >
                    {MONTHS.map((m, idx) => (
                      <option key={m} value={idx}>{m}</option>
                    ))}
                  </select>
                  <select
                    value={year}
                    onChange={(e) => setYear(Number(e.target.value))}
                    className="text-xs font-semibold border border-gray-200 rounded px-1.5 py-0.5 bg-white"
                  >
                    {[2024, 2025, 2026].map((y) => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </div>
                <button
                  type="button"
                  aria-label="Next month"
                  onClick={() => setMonth((m) => (m === 11 ? 0 : m + 1))}
                  className="p-1 rounded hover:bg-gray-100 text-gray-600"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center text-[10px]">
                {WEEKDAYS.map((w) => (
                  <span key={w} className="font-semibold text-[#60337C]">{w}</span>
                ))}
                {Array.from({ length: firstDay }).map((_, i) => (
                  <span key={`empty-${i}`} />
                ))}
                {Array.from({ length: totalDays }, (_, i) => i + 1).map((day) => {
                  const isEdge = day === startDay || day === endDay;
                  const inRange = day > startDay && day < endDay;
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => handleSelectDay(day)}
                      className={cn(
                        'h-7 rounded-md text-[11px] font-medium transition-colors',
                        isEdge && 'bg-[#4E2866] text-white font-bold',
                        inRange && 'bg-[#EFE6FA] text-[#4E2866] font-semibold',
                        !isEdge && !inRange && 'text-gray-700 hover:bg-gray-100'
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
      </PopoverContent>
    </Popover>
  );
};

export default TlDateFilter;

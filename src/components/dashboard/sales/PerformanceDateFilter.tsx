import React, { useState } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, ChevronDown, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const STANDARD_MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

const WEEK_DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

interface PerformanceDateFilterProps {
  onFilterChange?: (filterLabel: string) => void;
}

export const PerformanceDateFilter: React.FC<PerformanceDateFilterProps> = ({ onFilterChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activePreset, setActivePreset] = useState<string>('This Month');
  const [showCustomCalendar, setShowCustomCalendar] = useState(false);

  // Calendar State for Custom Range
  const [year, setYear] = useState(2025);
  const [month, setMonth] = useState(8); // 8 = September (0-indexed)
  const [startDate, setStartDate] = useState<number | null>(9);
  const [endDate, setEndDate] = useState<number | null>(13);
  const [selectingState, setSelectingState] = useState<'start' | 'end'>('start');

  const years = [2023, 2024, 2025, 2026, 2027];

  const handlePresetSelect = (preset: string) => {
    if (preset === 'Custom Range') {
      setShowCustomCalendar(true);
      setActivePreset('Custom Range');
    } else {
      setActivePreset(preset);
      setShowCustomCalendar(false);
      setIsOpen(false);
      onFilterChange?.(preset);
    }
  };

  const formatDisplayDate = (day: number | null, m: number, y: number) => {
    if (!day) return 'Select Date';
    return `${day} ${STANDARD_MONTH_NAMES[m]} ${y}`;
  };

  const handleDateClick = (day: number) => {
    if (selectingState === 'start' || (startDate !== null && endDate !== null)) {
      setStartDate(day);
      setEndDate(null);
      setSelectingState('end');
    } else {
      if (startDate !== null && day < startDate) {
        setStartDate(day);
        setEndDate(null);
        setSelectingState('end');
      } else {
        setEndDate(day);
        setSelectingState('start');
      }
    }
  };

  const applyCustomRange = () => {
    const fromStr = formatDisplayDate(startDate, month, year);
    const toStr = formatDisplayDate(endDate ?? startDate, month, year);
    const label = `${fromStr} - ${toStr}`;
    setActivePreset(label);
    setIsOpen(false);
    onFilterChange?.(label);
  };

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(prev => prev - 1);
    } else {
      setMonth(prev => prev - 1);
    }
  };

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(prev => prev + 1);
    } else {
      setMonth(prev => prev + 1);
    }
  };

  // Generate grid dates for month
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  // Next month leading days to complete grid cells
  const totalCells = Math.ceil((firstDayOfWeek + daysInMonth) / 7) * 7;
  const nextMonthDaysCount = totalCells - (firstDayOfWeek + daysInMonth);

  return (
    <Popover open={isOpen} onOpenChange={(open) => {
      setIsOpen(open);
      if (!open) {
        setShowCustomCalendar(false);
      }
    }}>
      <PopoverTrigger asChild>
        <button
          className="p-1.5 px-2 hover:bg-purple-50 rounded-full text-[#371D45] transition cursor-pointer flex items-center justify-center"
          title={activePreset}
        >
          <CalendarIcon className="w-4 h-4 text-[#371D45]" />
        </button>
      </PopoverTrigger>
      
      <PopoverContent align="end" className="w-auto p-0 rounded-2xl border border-purple-100 shadow-xl bg-white overflow-hidden z-50">
        {!showCustomCalendar ? (
          <div className="w-48 p-2 space-y-1">
            <div className="px-2.5 py-1 text-[10px] font-black text-gray-400 uppercase tracking-wider">
              Select Period
            </div>
            {[
              { id: 'This Month', label: 'This Month' },
              { id: 'Last Month', label: 'Last Month' },
              { id: 'Last 6 Months', label: 'Last 6 Months' },
              { id: 'Custom Range', label: 'Custom Range' },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => handlePresetSelect(item.id)}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer",
                  activePreset === item.id || (item.id === 'Custom Range' && activePreset.includes('-'))
                    ? "bg-[#4A1D59] text-white shadow-xs"
                    : "text-gray-700 hover:bg-purple-50"
                )}
              >
                <span>{item.label}</span>
                {(activePreset === item.id || (item.id === 'Custom Range' && activePreset.includes('-'))) && (
                  <Check className="w-3.5 h-3.5 text-white" />
                )}
              </button>
            ))}
          </div>
        ) : (
          <div className="w-[270px] sm:w-[280px] p-3.5 space-y-3 bg-white">
            {/* Back Button */}
            <div className="flex items-center justify-between pb-1 border-b border-gray-100">
              <button
                onClick={() => setShowCustomCalendar(false)}
                className="text-[11px] font-bold text-purple-700 hover:underline flex items-center gap-0.5 cursor-pointer"
              >
                <ChevronLeft className="w-3 h-3" /> Back
              </button>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Custom Range</span>
            </div>

            {/* Date Range Display Header matching exact mockup */}
            <div className="flex items-center justify-around bg-white py-0.5">
              <div className="text-center flex-1">
                <p className="text-[10px] font-semibold text-gray-500 mb-0.5">From</p>
                <p className="text-xs font-extrabold text-[#4A1D59]">
                  {formatDisplayDate(startDate, month, year)}
                </p>
              </div>
              <div className="w-px bg-purple-200 self-stretch my-0.5" />
              <div className="text-center flex-1">
                <p className="text-[10px] font-semibold text-gray-500 mb-0.5">To</p>
                <p className="text-xs font-extrabold text-[#4A1D59]">
                  {formatDisplayDate(endDate ?? startDate, month, year)}
                </p>
              </div>
            </div>

            {/* Month & Year Selection Bar */}
            <div className="flex items-center justify-between px-0.5">
              <button 
                onClick={prevMonth}
                className="p-1 hover:bg-gray-100 rounded-lg text-gray-700 transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
              </button>

              <div className="flex items-center gap-1.5">
                {/* Month Dropdown */}
                <div className="relative">
                  <select
                    value={month}
                    onChange={(e) => setMonth(Number(e.target.value))}
                    className="appearance-none bg-white border border-gray-200 rounded-lg px-2 py-1 pr-6 text-xs font-extrabold text-gray-900 shadow-2xs cursor-pointer focus:outline-none focus:ring-1 focus:ring-purple-200"
                  >
                    {STANDARD_MONTH_NAMES.map((m, i) => (
                      <option key={m} value={i}>{m}</option>
                    ))}
                  </select>
                  <ChevronDown className="w-3 h-3 text-gray-500 absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                {/* Year Dropdown */}
                <div className="relative">
                  <select
                    value={year}
                    onChange={(e) => setYear(Number(e.target.value))}
                    className="appearance-none bg-white border border-gray-200 rounded-lg px-2 py-1 pr-6 text-xs font-extrabold text-gray-900 shadow-2xs cursor-pointer focus:outline-none focus:ring-1 focus:ring-purple-200"
                  >
                    {years.map(y => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                  <ChevronDown className="w-3 h-3 text-gray-500 absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <button 
                onClick={nextMonth}
                className="p-1 hover:bg-gray-100 rounded-lg text-gray-700 transition cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            {/* Week Days Header */}
            <div className="grid grid-cols-7 text-center">
              {WEEK_DAYS.map(day => (
                <span key={day} className="text-[10px] font-bold text-purple-400 py-0.5">{day}</span>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-y-1 text-center">
              {/* Empty leading slots or prev month days */}
              {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                <div key={`prev-${i}`} className="h-7 flex items-center justify-center text-[10px] text-gray-300 font-medium select-none">
                  {daysInPrevMonth - firstDayOfWeek + i + 1}
                </div>
              ))}

              {/* Month Days */}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const isStart = startDate === day;
                const isEnd = endDate === day;
                const isInRange = startDate !== null && endDate !== null && day > startDate && day < endDate;

                return (
                  <div key={day} className="h-7 flex items-center justify-center relative">
                    <button
                      onClick={() => handleDateClick(day)}
                      className={cn(
                        "h-7 w-7 text-xs font-extrabold transition-all cursor-pointer flex items-center justify-center",
                        (isStart || isEnd) && "bg-[#4A1D59] text-white rounded-lg shadow-xs z-10",
                        isInRange && "bg-gray-100 text-gray-900 rounded-xs w-full h-7",
                        !isStart && !isEnd && !isInRange && "text-gray-900 hover:bg-purple-50 rounded-lg"
                      )}
                    >
                      {day}
                    </button>
                  </div>
                );
              })}

              {/* Next Month Leading Days */}
              {Array.from({ length: nextMonthDaysCount }).map((_, i) => (
                <div key={`next-${i}`} className="h-7 flex items-center justify-center text-[10px] text-gray-300 font-medium select-none">
                  {i + 1}
                </div>
              ))}
            </div>

            {/* Footer Action Buttons */}
            <div className="flex items-center justify-between pt-1.5 border-t border-gray-100">
              <button
                onClick={() => {
                  setStartDate(9);
                  setEndDate(13);
                  setMonth(8);
                  setYear(2025);
                }}
                className="text-[11px] font-bold text-gray-500 hover:text-gray-800 transition cursor-pointer"
              >
                Reset
              </button>
              <button
                onClick={applyCustomRange}
                className="px-4 py-1.5 rounded-lg bg-[#4A1D59] hover:bg-[#381544] text-white text-xs font-black shadow-xs transition cursor-pointer"
              >
                Apply Range
              </button>
            </div>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
};

export default PerformanceDateFilter;

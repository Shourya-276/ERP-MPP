import React, { useState, useRef, useEffect } from 'react';
import { Calendar as CalendarIcon, Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type DatePreset = 
  | 'Last 7 Days'
  | 'Last 30 Days'
  | 'Last 90 Days'
  | 'This Month'
  | 'Last Month'
  | 'This Year'
  | 'Lifetime'
  | 'Custom Range';

const presets: DatePreset[] = [
  'Last 7 Days',
  'Last 30 Days',
  'Last 90 Days',
  'This Month',
  'Last Month',
  'This Year',
  'Lifetime',
  'Custom Range',
];

interface DateFilterDropdownProps {
  onSelectPreset?: (preset: DatePreset) => void;
  onSelectCustomRange?: (from: Date, to: Date) => void;
}

const DateFilterDropdown: React.FC<DateFilterDropdownProps> = ({
  onSelectPreset,
  onSelectCustomRange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState<DatePreset>('This Month');
  const [showCustomModal, setShowCustomModal] = useState(false);

  // Custom Range state
  const [fromDate, setFromDate] = useState<string>('2025-12-01');
  const [toDate, setToDate] = useState<string>('2025-12-31');
  const [pickerMonth, setPickerMonth] = useState<number>(11); // 0-indexed (11 = Dec)
  const [pickerYear, setPickerYear] = useState<number>(2025);

  const containerRef = useRef<HTMLDivElement>(null);

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handlePresetClick = (preset: DatePreset) => {
    setSelectedPreset(preset);
    if (onSelectPreset) {
      onSelectPreset(preset);
    }

    if (preset === 'Custom Range') {
      setShowCustomModal(true);
      setIsOpen(false);
    } else {
      setIsOpen(false);
    }
  };

  const handleApplyCustomRange = () => {
    if (onSelectCustomRange && fromDate && toDate) {
      onSelectCustomRange(new Date(fromDate), new Date(toDate));
    }
    setShowCustomModal(false);
  };

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const years = [2023, 2024, 2025, 2026, 2027];

  const handlePrevMonth = () => {
    if (pickerMonth === 0) {
      setPickerMonth(11);
      setPickerYear(pickerYear - 1);
    } else {
      setPickerMonth(pickerMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (pickerMonth === 11) {
      setPickerMonth(0);
      setPickerYear(pickerYear + 1);
    } else {
      setPickerMonth(pickerMonth + 1);
    }
  };

  // Days rendering for Custom Range Calendar
  const getDaysInMonth = (month: number, year: number) => {
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    return { firstDay, totalDays };
  };

  const { firstDay, totalDays } = getDaysInMonth(pickerMonth, pickerYear);

  return (
    <div className="relative inline-block text-left" ref={containerRef}>
      {/* Calendar Icon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 rounded-2xl bg-purple-100/80 hover:bg-purple-200/80 flex items-center justify-center transition-all cursor-pointer shadow-xs border border-purple-200/60"
        title="Filter by date range"
        aria-label="Filter by date range"
      >
        <CalendarIcon className="w-5 h-5 text-purple-700" />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in-50 zoom-in-95">
          <div className="px-3 py-1.5 border-b border-gray-100">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Select Time Period</span>
          </div>
          <div className="py-1">
            {presets.map((preset) => {
              const isSelected = selectedPreset === preset;
              return (
                <button
                  key={preset}
                  onClick={() => handlePresetClick(preset)}
                  className={`w-full text-left px-4 py-2 text-xs font-semibold flex items-center justify-between transition-colors ${
                    isSelected
                      ? 'bg-purple-50 text-purple-900'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span>{preset}</span>
                  {isSelected && <Check className="w-4 h-4 text-purple-600 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Custom Range Picker Modal */}
      {showCustomModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-6 shadow-2xl border border-gray-100 max-w-md w-full animate-in fade-in-50 zoom-in-95">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-4">
              <div>
                <h3 className="text-base font-bold text-gray-900">Custom Date Range</h3>
                <p className="text-xs text-gray-500">Select start and end dates</p>
              </div>
              <button 
                onClick={() => setShowCustomModal(false)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Inputs row */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">From Date</label>
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="w-full px-3 py-1.5 border border-gray-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">To Date</label>
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="w-full px-3 py-1.5 border border-gray-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Month / Year navigation header */}
            <div className="flex items-center justify-between bg-purple-50 rounded-2xl p-3 mb-4">
              <button 
                onClick={handlePrevMonth}
                className="p-1 rounded-lg text-purple-700 hover:bg-purple-100"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2">
                <select
                  value={pickerMonth}
                  onChange={(e) => setPickerMonth(Number(e.target.value))}
                  className="bg-white border border-purple-200 rounded-lg text-xs font-bold text-purple-900 px-2 py-1 focus:outline-none"
                >
                  {months.map((m, idx) => (
                    <option key={m} value={idx}>{m}</option>
                  ))}
                </select>
                <select
                  value={pickerYear}
                  onChange={(e) => setPickerYear(Number(e.target.value))}
                  className="bg-white border border-purple-200 rounded-lg text-xs font-bold text-purple-900 px-2 py-1 focus:outline-none"
                >
                  {years.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>

              <button 
                onClick={handleNextMonth}
                className="p-1 rounded-lg text-purple-700 hover:bg-purple-100"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Range Calendar Grid */}
            <div className="mb-5">
              <div className="grid grid-cols-7 mb-2">
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                  <div key={d} className="text-center text-[11px] font-semibold text-gray-400 uppercase">
                    {d}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`blank-${i}`} className="h-7 w-7" />
                ))}
                {Array.from({ length: totalDays }).map((_, i) => {
                  const dayNum = i + 1;
                  // Dummy highlight logic for range 1 to 15
                  const isInRange = dayNum >= 1 && dayNum <= 15;
                  const isStart = dayNum === 1;
                  const isEnd = dayNum === 15;

                  return (
                    <div key={dayNum} className="flex items-center justify-center">
                      <button
                        className={`w-7 h-7 rounded-full text-xs font-medium transition-all ${
                          isStart || isEnd
                            ? 'bg-purple-700 text-white font-bold'
                            : isInRange
                            ? 'bg-purple-100 text-purple-900 font-semibold'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        {dayNum}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-100">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCustomModal(false)}
                className="rounded-xl text-xs font-semibold"
              >
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={handleApplyCustomRange}
                className="bg-purple-700 hover:bg-purple-800 text-white rounded-xl text-xs font-semibold px-4"
              >
                Apply Range
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DateFilterDropdown;

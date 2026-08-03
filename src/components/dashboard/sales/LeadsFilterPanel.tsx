import React, { useState } from 'react';
import { 
  SlidersHorizontal,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export interface FilterState {
  status: string;
  projectName: string;
  location: string;
  age: string;
  source: string;
  budget: string;
  dateRange: string;
  customStartDate: Date | null;
  customEndDate: Date | null;
}

interface FilterDropdownProps {
  onApply?: (filters: FilterState) => void;
  onClear?: () => void;
}

const months = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

const formatCalendarDate = (d: Date | null) => {
  if (!d) return 'Select Date';
  const day = d.getDate();
  const monthStr = months[d.getMonth()];
  const year = d.getFullYear();
  return `${day} ${monthStr} ${year}`;
};

const CalendarView: React.FC<{
  startDate: Date | null;
  endDate: Date | null;
  onSelectRange: (start: Date | null, end: Date | null) => void;
  onClose: () => void;
}> = ({ startDate, endDate, onSelectRange, onClose }) => {
  const [viewDate, setViewDate] = useState<Date>(startDate || new Date(2025, 8, 1));
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const handlePrevMonth = () => {
    setViewDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(year, month + 1, 1));
  };

  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setViewDate(new Date(year, parseInt(e.target.value), 1));
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setViewDate(new Date(parseInt(e.target.value), month, 1));
  };

  const handleDayClick = (day: number) => {
    const clickedDate = new Date(year, month, day);
    if (!startDate || (startDate && endDate)) {
      onSelectRange(clickedDate, null);
    } else {
      if (clickedDate < startDate) {
        onSelectRange(clickedDate, null);
      } else {
        onSelectRange(startDate, clickedDate);
        onClose();
      }
    }
  };

  const isSameDay = (d1: Date | null, d2: Date) => {
    if (!d1) return false;
    return d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate();
  };

  const isInRange = (d: Date) => {
    if (!startDate || !endDate) return false;
    const time = d.getTime();
    return time > startDate.getTime() && time < endDate.getTime();
  };

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const yearsList = Array.from({ length: 11 }, (_, i) => 2020 + i);

  return (
    <div className="w-[290px] bg-white rounded-3xl p-4 shadow-2xl border border-gray-100 space-y-3 animate-in fade-in zoom-in-95 duration-200">
      {/* Date Header */}
      <div className="flex items-center justify-between pb-2.5 border-b border-gray-100 text-center">
        <div className="flex-1">
          <p className="text-[10px] font-medium text-gray-400">From</p>
          <p className="text-xs font-bold text-[#5C256F] mt-0.5">
            {formatCalendarDate(startDate)}
          </p>
        </div>
        <div className="w-[1px] h-7 bg-purple-100 mx-2" />
        <div className="flex-1">
          <p className="text-[10px] font-medium text-gray-400">To</p>
          <p className="text-xs font-bold text-[#5C256F] mt-0.5">
            {formatCalendarDate(endDate)}
          </p>
        </div>
      </div>

      {/* Month & Year Selectors */}
      <div className="flex items-center justify-between px-1">
        <button
          type="button"
          onClick={handlePrevMonth}
          className="p-1 rounded-full hover:bg-gray-100 text-gray-600 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-1.5">
          <select
            value={month}
            onChange={handleMonthChange}
            className="text-xs font-bold text-[#1A1A1A] bg-gray-50 border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-purple-400 cursor-pointer"
          >
            {months.map((m, idx) => (
              <option key={m} value={idx}>{m}</option>
            ))}
          </select>

          <select
            value={year}
            onChange={handleYearChange}
            className="text-xs font-bold text-[#1A1A1A] bg-gray-50 border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-purple-400 cursor-pointer"
          >
            {yearsList.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={handleNextMonth}
          className="p-1 rounded-full hover:bg-gray-100 text-gray-600 transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Days header */}
      <div className="grid grid-cols-7 text-center text-[11px] font-bold text-[#9A7AA0]">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
          <div key={day} className="py-0.5">{day}</div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 text-center text-xs gap-y-0.5">
        {Array.from({ length: firstDay }).map((_, i) => {
          const prevDay = daysInPrevMonth - firstDay + 1 + i;
          return (
            <div key={`prev-${i}`} className="py-1 text-gray-300 font-medium">
              {prevDay}
            </div>
          );
        })}

        {Array.from({ length: daysInMonth }).map((_, i) => {
          const dayNum = i + 1;
          const currentDate = new Date(year, month, dayNum);
          const isStart = isSameDay(startDate, currentDate);
          const isEnd = isSameDay(endDate, currentDate);
          const inRange = isInRange(currentDate);

          return (
            <button
              key={dayNum}
              type="button"
              onClick={() => handleDayClick(dayNum)}
              className={cn(
                "py-1 font-bold transition-all rounded-lg relative text-xs",
                (isStart || isEnd) && "bg-[#5C256F] text-white shadow-md z-10",
                inRange && "bg-gray-100 text-gray-900 rounded-none",
                !isStart && !isEnd && !inRange && "text-gray-800 hover:bg-purple-50 hover:text-[#5C256F]"
              )}
            >
              {dayNum}
            </button>
          );
        })}

        {Array.from({ length: (42 - (firstDay + daysInMonth)) % 7 }).map((_, i) => (
          <div key={`next-${i}`} className="py-1 text-gray-300 font-medium">
            {i + 1}
          </div>
        ))}
      </div>
    </div>
  );
};

const LeadsFilterDropdown: React.FC<FilterDropdownProps> = ({ onApply, onClear }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  // Filter States
  const [status, setStatus] = useState<string>('');
  const [projectName, setProjectName] = useState<string>('');
  const [location, setLocation] = useState<string>('');
  const [age, setAge] = useState<string>('');
  const [source, setSource] = useState<string>('');
  const [budget, setBudget] = useState<string>('');
  const [dateRange, setDateRange] = useState<string>('');
  const [customStartDate, setCustomStartDate] = useState<Date | null>(null);
  const [customEndDate, setCustomEndDate] = useState<Date | null>(null);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const handleOptionSelect = (sectionKey: string, value: string) => {
    if (sectionKey === 'status') setStatus(value);
    if (sectionKey === 'projectName') setProjectName(value);
    if (sectionKey === 'location') setLocation(value);
    if (sectionKey === 'age') setAge(value);
    if (sectionKey === 'source') setSource(value);
    if (sectionKey === 'budget') setBudget(value);
    if (sectionKey === 'dateRange') {
      setDateRange(value);
      if (value === 'Custom Range') {
        setIsCalendarOpen(true);
      } else {
        setIsCalendarOpen(false);
        setCustomStartDate(null);
        setCustomEndDate(null);
      }
    }
  };

  const getValueForSection = (sectionKey: string) => {
    switch (sectionKey) {
      case 'status': return status;
      case 'projectName': return projectName;
      case 'location': return location;
      case 'age': return age;
      case 'source': return source;
      case 'budget': return budget;
      case 'dateRange': return dateRange;
      default: return '';
    }
  };

  const handleClearFilters = () => {
    setStatus('');
    setProjectName('');
    setLocation('');
    setAge('');
    setSource('');
    setBudget('');
    setDateRange('');
    setCustomStartDate(null);
    setCustomEndDate(null);
    setExpandedSection(null);
    setIsCalendarOpen(false);
    onClear?.();
  };

  const handleApplyFilters = () => {
    const filterData: FilterState = {
      status,
      projectName,
      location,
      age,
      source,
      budget,
      dateRange,
      customStartDate,
      customEndDate
    };
    onApply?.(filterData);
    setIsOpen(false);
  };

  const filterSections = [
    {
      title: 'Status',
      key: 'status',
      options: ['All', 'Follow Ups', 'Visit Follow Ups', 'Revisit Follow Ups', 'Revisit Scheduled']
    },
    {
      title: 'Project Name',
      key: 'projectName',
      options: ['All Projects', 'Swastik Galaxy', 'Swastik Legacy']
    },
    {
      title: 'Location',
      key: 'location',
      options: ['Vikhroli', 'Ghatkopar', 'Chembur', 'Thane', 'Mulund']
    },
    {
      title: 'Age',
      key: 'age',
      options: ['18 – 25', '26 – 35', '36 – 45', '46 – 55', '56+']
    },
    {
      title: 'Source',
      key: 'source',
      options: ['Marketing', 'Pre-Sales', 'Referral', 'Channel Partner', 'Developer Reference']
    },
    {
      title: 'Budget',
      key: 'budget',
      options: ['₹71 Lacs – ₹80 Lacs', '₹81 Lacs – ₹90 Lacs', '₹90 Lacs – ₹1 Cr', '₹1.01 Cr – ₹1.20 Cr', '₹1.20 Cr & Above']
    },
    {
      title: 'Date Range',
      key: 'dateRange',
      options: ['Last 7 Days', 'Last 30 Days', 'Last 90 Days', 'This Month', 'Last Month', 'This Year', 'Lifetime', 'Custom Range']
    }
  ];

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button 
          variant="outline" 
          className="h-11 rounded-[16px] text-xs font-bold text-gray-600 border-gray-100 px-5 bg-white hover:bg-slate-50 shadow-sm"
        >
          <SlidersHorizontal className="w-4 h-4 mr-2 text-gray-500" /> Filter
        </Button>
      </PopoverTrigger>
      <PopoverContent 
        side="bottom"
        align="end"
        sideOffset={8}
        className="w-auto p-0 border-none bg-transparent shadow-none z-50" 
      >
        <div className="flex flex-col md:flex-row gap-3 items-start relative">
          {/* Main Filter Dropdown Card */}
          <div className="w-[320px] max-h-[380px] bg-white shadow-2xl rounded-3xl border border-gray-100 flex flex-col overflow-hidden">
            {/* Header */}
            <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-gray-700" />
                <h2 className="text-sm font-bold text-[#1A1A1A]">Filter</h2>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Filter List */}
            <div className="flex-1 overflow-y-auto max-h-[300px] custom-filter-scrollbar p-4 space-y-2">
              {filterSections.map((section) => {
                const isExpanded = expandedSection === section.title;
                const selectedVal = getValueForSection(section.key);

                return (
                  <div key={section.title} className="space-y-1.5">
                    <button 
                      type="button"
                      onClick={() => setExpandedSection(isExpanded ? null : section.title)}
                      className="w-full bg-[#F2F2F2] hover:bg-[#EAEAEA] transition-colors rounded-xl px-4 py-2.5 flex items-center justify-between group cursor-pointer"
                    >
                      <span className="text-xs font-bold text-[#1A1A1A]">
                        {section.title}
                      </span>
                      <span className="text-gray-700 font-bold text-base leading-none">
                        {isExpanded ? '−' : '+'}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="py-1.5 space-y-2 px-2 animate-in fade-in slide-in-from-top-1 duration-200">
                        {section.options.map((option) => {
                          const isSelected = selectedVal === option;
                          return (
                            <div
                              key={option}
                              onClick={() => handleOptionSelect(section.key, option)}
                              className="flex items-center gap-2.5 cursor-pointer group py-0.5"
                            >
                              <div className={cn(
                                "w-3.5 h-3.5 rounded-full flex items-center justify-center transition-all shrink-0",
                                isSelected ? "border-2 border-[#5C256F]" : "border border-gray-400 group-hover:border-gray-600"
                              )}>
                                {isSelected && (
                                  <div className="w-1.5 h-1.5 rounded-full bg-[#5C256F]" />
                                )}
                              </div>
                              <span className={cn(
                                "text-xs transition-colors",
                                isSelected ? "text-[#371D45] font-semibold" : "text-gray-700 font-medium group-hover:text-gray-900"
                              )}>
                                {option}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Footer Buttons */}
            <div className="px-4 py-3 border-t border-gray-100 bg-white flex items-center justify-between gap-3 shrink-0">
              <Button 
                type="button"
                variant="ghost"
                onClick={handleClearFilters}
                className="text-xs font-bold text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-xl px-3 py-2 h-8"
              >
                Clear Filters
              </Button>
              <Button 
                type="button"
                onClick={handleApplyFilters}
                className="bg-[#4A1D59] hover:bg-[#371D45] text-white font-bold text-xs px-5 py-2 h-8 rounded-xl shadow-md transition-all active:scale-[0.98]"
              >
                Apply Filters
              </Button>
            </div>
          </div>

          {/* Custom Range Calendar Card */}
          {dateRange === 'Custom Range' && isCalendarOpen && (
            <CalendarView
              startDate={customStartDate}
              endDate={customEndDate}
              onSelectRange={(start, end) => {
                setCustomStartDate(start);
                setCustomEndDate(end);
              }}
              onClose={() => setIsCalendarOpen(false)}
            />
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default LeadsFilterDropdown;

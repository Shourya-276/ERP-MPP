import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CalendarWidget: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 11, 1)); // December 2025
  const todayDate = 17; // Highlight 17 as in reference image

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();

    return { daysInMonth, startingDay };
  };

  const { daysInMonth, startingDay } = getDaysInMonth(currentDate);

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Dummy dates with alerts/events (18, 27, 29)
  const eventDays = [18, 27, 29];

  const renderDays = () => {
    const days = [];

    // Empty cells for days before the first day of month
    for (let i = 0; i < startingDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-6 w-6" />);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const isSelected = day === todayDate && currentDate.getMonth() === 11 && currentDate.getFullYear() === 2025;
      const hasEvent = eventDays.includes(day);

      days.push(
        <div key={day} className="flex items-center justify-center relative">
          <button
            className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-medium transition-all ${
              isSelected
                ? 'bg-[#6B21A8] text-white font-bold shadow-2xs'
                : 'text-gray-700 hover:bg-purple-50'
            }`}
          >
            {day}
          </button>
          {hasEvent && !isSelected && (
            <span className="absolute top-0 right-0.5 w-1 h-1 rounded-full bg-red-500"></span>
          )}
        </div>
      );
    }

    return days;
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xs border border-purple-100/80 h-[235px] flex flex-col overflow-hidden">
      {/* Header */}
      <div
        className="px-3.5 py-2 flex items-center justify-between shrink-0"
        style={{ background: 'linear-gradient(90deg, #E9D4FF 0%, #DAB2FF 100%)' }}
      >
        <button 
          onClick={prevMonth} 
          className="text-[#4A1D59] hover:bg-black/5 rounded-full p-0.5 transition-colors"
          aria-label="Previous Month"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="font-bold text-[#4A1D59] text-sm tracking-tight">
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </span>
        <button 
          onClick={nextMonth} 
          className="text-[#4A1D59] hover:bg-black/5 rounded-full p-0.5 transition-colors"
          aria-label="Next Month"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="p-2.5 flex-1 flex flex-col justify-between">
        {/* Days of week */}
        <div className="grid grid-cols-7 mb-0.5 shrink-0">
          {daysOfWeek.map((day) => (
            <div key={day} className="text-center text-[10px] text-gray-400 font-semibold">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-y-0.5 flex-1 items-center content-center">
          {renderDays()}
        </div>
      </div>
    </div>
  );
};

export default CalendarWidget;

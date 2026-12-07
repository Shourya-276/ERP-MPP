import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const MonthCalendar = () => {
  const today = new Date();
  const [viewDate, setViewDate] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthLabel = viewDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const handlePrevMonth = () => {
    setViewDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(year, month + 1, 1));
  };

  const cells: Array<number | null> = [
    ...Array<null>(firstDayOfWeek).fill(null),
    ...Array.from({ length: daysInMonth }, (_, idx) => idx + 1),
  ];

  const isToday = (day: number) =>
    day === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear();

  return (
    <div className="bg-white rounded-2xl border border-purple-100/80 shadow-sm overflow-hidden">
      <div
        className="px-4 py-2.5 flex items-center justify-between"
        style={{ background: 'linear-gradient(90deg, #E9D4FF 0%, #DAB2FF 100%)' }}
      >
        <button
          type="button"
          onClick={handlePrevMonth}
          aria-label="Previous month"
          className="p-1 rounded-md text-[#59168B] hover:bg-white/40 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <span className="text-xs font-extrabold text-[#59168B]">{monthLabel}</span>
        <button
          type="button"
          onClick={handleNextMonth}
          aria-label="Next month"
          className="p-1 rounded-md text-[#59168B] hover:bg-white/40 transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="p-3">
        <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
          {WEEKDAYS.map((day) => (
            <span key={day} className="text-[10px] font-semibold text-gray-400">
              {day}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1 text-center">
          {cells.map((day, idx) => (
            <div key={idx} className="h-7 flex items-center justify-center">
              {day !== null && (
                <span
                  className={cn(
                    'w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-medium',
                    isToday(day)
                      ? 'bg-[#59168B] text-white font-bold shadow-2xs'
                      : 'text-gray-700'
                  )}
                >
                  {day}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MonthCalendar;

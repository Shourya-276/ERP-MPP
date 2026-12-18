import { Calendar } from 'lucide-react';

const PeriodPills = () => {
  const now = new Date();
  const previousMonths = [1, 2, 3].map((offset) => {
    const d = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    return d.toLocaleDateString('en-US', { month: 'short' });
  });

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        className="px-4 py-1.5 rounded-full bg-[#60337C] text-white text-xs font-bold shadow-xs"
      >
        Today
      </button>
      <button
        type="button"
        className="px-4 py-1.5 rounded-full bg-white border border-gray-200 text-gray-700 text-xs font-semibold hover:bg-gray-50 transition-colors"
      >
        This Month
      </button>
      {previousMonths.map((label) => (
        <button
          key={label}
          type="button"
          className="px-4 py-1.5 rounded-full bg-white border border-gray-200 text-gray-700 text-xs font-semibold hover:bg-gray-50 transition-colors"
        >
          {label}
        </button>
      ))}
      <button
        type="button"
        aria-label="Select date range"
        className="w-8 h-8 rounded-full bg-white border border-gray-200 text-[#60337C] flex items-center justify-center hover:bg-gray-50 transition-colors"
      >
        <Calendar className="w-4 h-4" />
      </button>
    </div>
  );
};

export default PeriodPills;

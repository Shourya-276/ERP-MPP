import { Minus, Plus } from 'lucide-react';

interface DeveloperPocSectionProps {
  isOpen: boolean;
  onToggle: () => void;
}

const DeveloperPocSection = ({
  isOpen,
  onToggle,
}: DeveloperPocSectionProps) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-5 py-3.5 bg-[#FAF7FD] flex items-center justify-between text-left"
      >
        <span className="text-sm font-bold text-[#60337C]">D. POC</span>
        {isOpen ? (
          <Minus className="w-4 h-4 text-[#60337C]" />
        ) : (
          <Plus className="w-4 h-4 text-[#60337C]" />
        )}
      </button>

      {isOpen && (
        <div className="p-5">
          <div className="rounded-xl border border-dashed border-gray-200 bg-slate-50/50 py-8 px-4 text-center">
            <p className="text-xs font-semibold text-gray-700">POC Details</p>
            <p className="text-[11px] text-gray-500 mt-1">
              Fields for this section will be added once details are shared.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeveloperPocSection;

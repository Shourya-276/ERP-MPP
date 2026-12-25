import { Search } from 'lucide-react';
import catIllustration from '@/assets/cat.png';

interface PreSalesTableSearchProps {
  value: string;
  onChange: (value: string) => void;
  ariaLabel?: string;
  placeholder?: string;
}

const PreSalesTableSearch = ({
  value,
  onChange,
  ariaLabel = 'Search by Lead Name, Lead ID',
  placeholder = 'Search by Lead Name, Lead ID',
}: PreSalesTableSearchProps) => {
  return (
    <div className="relative flex-1 max-w-md ml-24 lg:ml-28">
      <img
        src={catIllustration}
        alt="Pre-Sales cat mascot"
        className="w-[100px] h-[200px] object-contain absolute -left-[104px] lg:-left-[112px] -top-[96px] pointer-events-none select-none z-10"
      />
      <Search className="w-4 h-4 text-gray-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      <input
        type="text"
        aria-label={ariaLabel}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-10 pl-4 pr-10 rounded-full border border-gray-200 bg-[#F8FAFC] text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200"
      />
    </div>
  );
};

export default PreSalesTableSearch;

import React from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import catImage from '@/assets/cat.png';
import { cn } from '@/lib/utils';

interface TableSearchBarProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  catClassName?: string;
}

export const TableSearchBar: React.FC<TableSearchBarProps> = ({
  placeholder = "Search by Lead Name, Lead ID...",
  value,
  onChange,
  className,
  catClassName,
}) => {
  return (
    <div className={cn("flex flex-1 max-w-2xl relative group", className)}>
      <img 
        src={catImage} 
        alt="Cat" 
        className={cn(
          "absolute w-32 h-32 object-contain drop-shadow-xl select-none pointer-events-none z-10",
          catClassName || "-left-28 -top-14"
        )} 
      />
      <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#4A1D59] transition-colors" />
      <Input 
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="pl-14 h-14 bg-slate-50/80 border-none rounded-[20px] text-base font-medium placeholder:text-gray-400 focus-visible:ring-2 focus-visible:ring-purple-100 transition-all"
      />
    </div>
  );
};

export default TableSearchBar;

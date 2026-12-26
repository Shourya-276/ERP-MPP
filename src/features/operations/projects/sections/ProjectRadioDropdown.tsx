import { ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface ProjectRadioDropdownProps<T extends string> {
  label: string;
  value: T;
  options: T[];
  onChange: (value: T) => void;
  placeholder?: string;
  menuWidthClass?: string;
  required?: boolean;
}

const ProjectRadioDropdown = <T extends string>({
  label,
  value,
  options,
  onChange,
  placeholder,
  menuWidthClass = 'w-56',
  required,
}: ProjectRadioDropdownProps<T>) => {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            aria-label={label}
            className="w-full h-9 px-3 rounded-lg border border-gray-200 bg-white text-xs text-gray-800 inline-flex items-center justify-between hover:bg-gray-50"
          >
            <span className={value ? 'text-gray-800' : 'text-gray-400'}>
              {value || placeholder}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className={menuWidthClass}>
          <DropdownMenuRadioGroup
            value={value}
            onValueChange={(val) => onChange(val as T)}
          >
            {options.map((option) => (
              <DropdownMenuRadioItem key={option} value={option}>
                {option}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default ProjectRadioDropdown;

import { Check, ChevronDown } from 'lucide-react';
import DateFilterDropdown, {
  type DatePreset,
} from '@/components/common/DateFilterDropdown';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type {
  PreSalesKpiItem,
  ProjectContextOption,
} from '@/features/presales/types/presales.types';
import PreSalesKpiGrid from './PreSalesKpiGrid';

interface PreSalesContextBarProps {
  activeContext: ProjectContextOption;
  contextOptions: ProjectContextOption[];
  onSelectContext: (contextId: string) => void;
  onSelectDatePreset: (preset: DatePreset) => void;
  onSelectCustomRange: (from: Date, to: Date) => void;
  kpis: PreSalesKpiItem[];
}

const PreSalesContextBar = ({
  activeContext,
  contextOptions,
  onSelectContext,
  onSelectDatePreset,
  onSelectCustomRange,
  kpis,
}: PreSalesContextBarProps) => {
  return (
    <div className="bg-[#FDF0F0]/80 rounded-2xl p-3 border border-[#F8DCDC] space-y-10
     ">
      <div className="bg-white rounded-xl p-3 shadow-2xs border border-gray-100 flex items-center justify-between gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Select project context"
              className="flex-1 grid grid-cols-3 gap-2 sm:gap-4 text-left group cursor-pointer focus:outline-none"
            >
              <div className="border-r border-gray-100 pr-2">
                <p className="text-[10px] sm:text-[11px] font-medium text-gray-400">
                  Location
                </p>
                <p className="text-xs sm:text-base font-bold text-gray-900 truncate">
                  {activeContext.location}
                </p>
              </div>
              <div className="border-r border-gray-100 pr-2">
                <p className="text-[10px] sm:text-[11px] font-medium text-gray-400">
                  Project
                </p>
                <p className="text-xs sm:text-base font-bold text-gray-900 truncate">
                  {activeContext.project}
                </p>
              </div>
              <div className="flex items-center justify-between gap-1 min-w-0">
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-[11px] font-medium text-gray-400">
                    Project Name
                  </p>
                  <p className="text-xs sm:text-base font-bold text-gray-900 truncate">
                    {activeContext.projectName}
                  </p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block" />
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-64">
            {contextOptions.map((opt) => (
              <DropdownMenuItem
                key={opt.id}
                onClick={() => onSelectContext(opt.id)}
                className="flex items-center justify-between text-xs"
              >
                <span>
                  {opt.location} — {opt.projectName}
                </span>
                {opt.id === activeContext.id && (
                  <Check className="w-3.5 h-3.5 text-[#4A1D59]" />
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="shrink-0">
          <DateFilterDropdown
            onSelectPreset={onSelectDatePreset}
            onSelectCustomRange={onSelectCustomRange}
          />
        </div>
      </div>

      <PreSalesKpiGrid items={kpis} />
    </div>
  );
};

export default PreSalesContextBar;

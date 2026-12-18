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
import {
  REPORT_CAMPAIGNS,
  REPORT_PLATFORMS,
  REPORT_PROJECTS,
} from '@/features/presales/constants/presalesReports.constants';
import type { ReportOption } from '@/features/presales/types/presalesReports.types';

interface ReportFilterBarProps {
  projectId: string;
  campaignId: string;
  platformId: string;
  totalLeads: number;
  onSelectProject: (id: string) => void;
  onSelectCampaign: (id: string) => void;
  onSelectPlatform: (id: string) => void;
  onSelectDatePreset: (preset: DatePreset) => void;
}

const SelectDropdown = ({
  options,
  selectedId,
  onSelect,
  valueClassName,
}: {
  options: ReportOption[];
  selectedId: string;
  onSelect: (id: string) => void;
  valueClassName?: string;
}) => {
  const current = options.find((o) => o.id === selectedId) ?? options[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="inline-flex items-center gap-1 text-xs font-bold focus:outline-none hover:opacity-80"
        >
          <span className={valueClassName ?? 'text-[#1E142D]'}>
            {current.label}
          </span>
          <ChevronDown className="w-3.5 h-3.5 text-gray-500 shrink-0" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-52">
        {options.map((opt) => (
          <DropdownMenuItem
            key={opt.id}
            onClick={() => onSelect(opt.id)}
            className="flex items-center justify-between text-xs"
          >
            <span>{opt.label}</span>
            {opt.id === current.id && (
              <Check className="w-3.5 h-3.5 text-[#60337C]" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

const ReportFilterBar = ({
  projectId,
  campaignId,
  platformId,
  totalLeads,
  onSelectProject,
  onSelectCampaign,
  onSelectPlatform,
  onSelectDatePreset,
}: ReportFilterBarProps) => {
  return (
    <>
      {/* Desktop single-row strip */}
      <div className="hidden md:flex items-center justify-between gap-3 bg-white rounded-2xl px-4 py-2.5 border border-gray-100 shadow-2xs flex-wrap">
        <div className="flex items-center gap-5 flex-wrap">
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-gray-400 font-medium">Project:</span>
            <SelectDropdown
              options={REPORT_PROJECTS}
              selectedId={projectId}
              onSelect={onSelectProject}
            />
          </div>

          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-gray-400 font-medium">Campaign:</span>
            <SelectDropdown
              options={REPORT_CAMPAIGNS}
              selectedId={campaignId}
              onSelect={onSelectCampaign}
            />
          </div>

          <DateFilterDropdown onSelectPreset={onSelectDatePreset} />

          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-gray-400 font-medium">Platform:</span>
            <SelectDropdown
              options={REPORT_PLATFORMS}
              selectedId={platformId}
              onSelect={onSelectPlatform}
              valueClassName="text-[#2563EB]"
            />
          </div>
        </div>

        <div className="px-3.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-gray-200/80 text-xs font-medium text-gray-500">
          Total Leads:{' '}
          <span className="text-sm font-extrabold text-[#1E142D] ml-1">
            {totalLeads}
          </span>
        </div>
      </div>

      {/* Mobile App compact context card */}
      <div className="md:hidden bg-white rounded-2xl p-3.5 border border-gray-100 shadow-2xs space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[10px] text-gray-400 font-medium">Project</p>
            <SelectDropdown
              options={REPORT_PROJECTS}
              selectedId={projectId}
              onSelect={onSelectProject}
            />
          </div>
          <div className="text-right">
            <p className="text-[10px] text-gray-400 font-medium">Total Leads</p>
            <p className="text-base font-extrabold text-[#1E142D]">
              {totalLeads}
            </p>
          </div>
        </div>

        <div className="pt-2 border-t border-gray-100 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1 text-[11px]">
            <span className="text-gray-400">Campaign:</span>
            <SelectDropdown
              options={REPORT_CAMPAIGNS}
              selectedId={campaignId}
              onSelect={onSelectCampaign}
            />
          </div>
          <SelectDropdown
            options={REPORT_PLATFORMS}
            selectedId={platformId}
            onSelect={onSelectPlatform}
            valueClassName="text-[#60337C]"
          />
        </div>
      </div>
    </>
  );
};

export default ReportFilterBar;

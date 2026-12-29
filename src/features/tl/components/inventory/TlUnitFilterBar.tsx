import { Check, ChevronDown, Search } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { UNIT_LEGEND_ITEMS } from '../../constants/tlInventoryGrid.constants';
import type {
  BhkFilterOption,
  UnitGridStatusFilter,
  UnitStatusType,
  WingId,
} from '../../types/tlInventory.types';

interface TlUnitFilterBarProps {
  activeWing: WingId;
  onSelectWing: (wing: WingId) => void;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  selectedBhk: BhkFilterOption[];
  onChangeBhk: (vals: BhkFilterOption[]) => void;
  selectedStatus: UnitGridStatusFilter[];
  onChangeStatus: (vals: UnitGridStatusFilter[]) => void;
  legendFilter: UnitStatusType | null;
  onToggleLegendFilter: (status: UnitStatusType | null) => void;
}

const WINGS: WingId[] = ['Wing A', 'Wing B', 'Wing C'];
const BHK_OPTS: BhkFilterOption[] = ['All Bhk Types', '1 Bhk', '2 Bhk', '3 Bhk'];
const STATUS_OPTS: UnitGridStatusFilter[] = [
  'All Status',
  'Available',
  'Sold',
  'Tenant',
  'Refuge Area',
];

const toggleOpt = <T extends string>(curr: T[], val: T, setter: (v: T[]) => void) =>
  setter(curr.includes(val) ? curr.filter((x) => x !== val) : [...curr, val]);

const TlUnitFilterBar = ({
  activeWing,
  onSelectWing,
  searchQuery,
  onSearchChange,
  selectedBhk,
  onChangeBhk,
  selectedStatus,
  onChangeStatus,
  legendFilter,
  onToggleLegendFilter,
}: TlUnitFilterBarProps) => {
  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center gap-2">
        {WINGS.map((wing) => (
          <button
            key={wing}
            type="button"
            onClick={() => onSelectWing(wing)}
            className={cn(
              'px-5 py-2 rounded-lg text-xs font-bold border transition-colors',
              activeWing === wing
                ? 'bg-[#4A1D59] text-white border-[#4A1D59]'
                : 'bg-white text-gray-700 border-gray-200 hover:bg-purple-50'
            )}
          >
            {wing}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative flex-1 min-w-[220px] max-w-xs">
          <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by owner name or flat number"
            className="w-full h-9 pl-8 pr-3 rounded-lg border border-gray-200 text-xs text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200"
          />
        </div>

        <Popover>
          <PopoverTrigger asChild>
            <button type="button" className="h-9 px-3 rounded-lg border border-gray-200 text-xs font-semibold text-gray-700 inline-flex items-center gap-2">
              <span>{selectedBhk.filter((x) => x !== 'All Bhk Types').join(', ') || 'All Bhk Types'}</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            </button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-48 p-3 rounded-2xl bg-white shadow-xl border border-gray-100 space-y-2">
            <p className="text-xs font-bold text-[#1E142D]">Configuration</p>
            {BHK_OPTS.map((opt) => {
              const checked = selectedBhk.includes(opt);
              return (
                <button key={opt} type="button" onClick={() => toggleOpt(selectedBhk, opt, onChangeBhk)} className="w-full flex items-center gap-2 py-1 text-xs text-gray-700">
                  <span className={cn('w-4 h-4 rounded border flex items-center justify-center', checked ? 'bg-[#4E2866] border-[#4E2866] text-white' : 'border-gray-300')}>
                    {checked && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </PopoverContent>
        </Popover>

        <Popover>
          <PopoverTrigger asChild>
            <button type="button" className="h-9 px-3 rounded-lg border border-gray-200 text-xs font-semibold text-gray-700 inline-flex items-center gap-2">
              <span>{selectedStatus.includes('All Status') ? 'All Status' : `${selectedStatus.length} Status`}</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            </button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-48 p-3 rounded-2xl bg-white shadow-xl border border-gray-100 space-y-2">
            <p className="text-xs font-bold text-[#1E142D]">Status</p>
            {STATUS_OPTS.map((opt) => {
              const checked = selectedStatus.includes(opt);
              return (
                <button key={opt} type="button" onClick={() => toggleOpt(selectedStatus, opt, onChangeStatus)} className="w-full flex items-center gap-2 py-1 text-xs text-gray-700">
                  <span className={cn('w-4 h-4 rounded border flex items-center justify-center', checked ? 'bg-[#4E2866] border-[#4E2866] text-white' : 'border-gray-300')}>
                    {checked && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {UNIT_LEGEND_ITEMS.map((item) => (
          <button
            key={item.status}
            type="button"
            onClick={() => onToggleLegendFilter(legendFilter === item.status ? null : item.status)}
            className={cn(
              'px-3 py-1 rounded-full text-[11px] font-bold transition-all',
              item.pillClass,
              legendFilter === item.status && 'ring-2 ring-[#4A1D59] ring-offset-1'
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TlUnitFilterBar;

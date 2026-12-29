import { Check, ChevronDown, RotateCcw } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import {
  DYNAMIC_AREA_OPTIONS,
  DYNAMIC_FLAT_OPTIONS,
  DYNAMIC_WING_OPTIONS,
} from '../../constants/tlInventory.constants';

interface TlDynamicPricingSectionProps {
  selectedWings: string[];
  selectedFlats: string[];
  selectedAreas: string[];
  onToggleWing: (val: string) => void;
  onToggleFlat: (val: string) => void;
  onToggleArea: (val: string) => void;
  onReset: () => void;
  stats: { total: number; unsold: number; blocked: number; hold: number; sold: number };
}

interface CheckboxDropdownProps {
  label: string;
  headerLabel: string;
  options: string[];
  selected: string[];
  onToggle: (val: string) => void;
}

const CheckboxDropdown = ({
  label,
  headerLabel,
  options,
  selected,
  onToggle,
}: CheckboxDropdownProps) => (
  <Popover>
    <PopoverTrigger asChild>
      <button
        type="button"
        className="h-9 px-3.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-xs font-medium text-gray-700 inline-flex items-center justify-between gap-3 min-w-[155px]"
      >
        <span className="truncate">
          {selected.length > 0 ? `${label} (${selected.length})` : label}
        </span>
        <ChevronDown className="w-3.5 h-3.5 text-gray-400 shrink-0" />
      </button>
    </PopoverTrigger>
    <PopoverContent align="start" className="w-60 p-3 rounded-2xl bg-white shadow-xl border border-gray-100 space-y-2">
      <p className="text-xs font-bold text-[#1E142D]">{headerLabel}</p>
      <div className="space-y-1.5">
        {options.map((opt) => {
          const checked = selected.includes(opt);
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onToggle(opt)}
              className="w-full px-1.5 py-1 rounded-md hover:bg-[#FAF7FD] flex items-center gap-2 text-left text-xs text-gray-700"
            >
              <span
                className={cn(
                  'w-4 h-4 rounded flex items-center justify-center border shrink-0',
                  checked ? 'bg-[#4E2866] border-[#4E2866] text-white' : 'border-gray-300 bg-white'
                )}
              >
                {checked && <Check className="w-3 h-3 stroke-[3]" />}
              </span>
              <span className="truncate">{opt}</span>
            </button>
          );
        })}
      </div>
    </PopoverContent>
  </Popover>
);

const TlDynamicPricingSection = ({
  selectedWings,
  selectedFlats,
  selectedAreas,
  onToggleWing,
  onToggleFlat,
  onToggleArea,
  onReset,
  stats,
}: TlDynamicPricingSectionProps) => {
  const pct = (value: number) => Math.min(100, Math.round((value / stats.total) * 100));

  const statusCards = [
    { key: 'UNSOLD', val: stats.unsold, bg: 'bg-[#FFF5F5]', pill: 'bg-[#EF4444]', valColor: 'text-[#EF4444]', bar: '#EF4444' },
    { key: 'BLOCKED', val: stats.blocked, bg: 'bg-[#F0F7FF]', pill: 'bg-[#3B82F6]', valColor: 'text-[#2563EB]', bar: '#2563EB' },
    { key: 'HOLD', val: stats.hold, bg: 'bg-[#FFFBEB]', pill: 'bg-[#F59E0B]', valColor: 'text-[#F59E0B]', bar: '#F59E0B' },
    { key: 'SOLD', val: stats.sold, bg: 'bg-[#ECFDF5]', pill: 'bg-[#10B981]', valColor: 'text-[#059669]', bar: '#059669' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2.5">
        <CheckboxDropdown label="Select Wing" headerLabel="Select Wing" options={DYNAMIC_WING_OPTIONS} selected={selectedWings} onToggle={onToggleWing} />
        <CheckboxDropdown label="Select Unit No." headerLabel="Select Flat No." options={DYNAMIC_FLAT_OPTIONS} selected={selectedFlats} onToggle={onToggleFlat} />
        <CheckboxDropdown label="Area Variation" headerLabel="Select Unit No" options={DYNAMIC_AREA_OPTIONS} selected={selectedAreas} onToggle={onToggleArea} />
        <button
          type="button"
          onClick={onReset}
          className="h-9 px-3.5 rounded-lg bg-[#EBECEE] hover:bg-gray-200 text-xs font-semibold text-gray-700 inline-flex items-center gap-1.5 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Search</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {statusCards.map((card) => (
          <div key={card.key} className={cn('rounded-xl p-4 border border-gray-100 space-y-2.5', card.bg)}>
            <span className={cn('inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold text-white uppercase', card.pill)}>
              {card.key}
            </span>
            <div>
              <p className="flex items-baseline gap-1">
                <span className={cn('text-2xl font-extrabold', card.valColor)}>{card.val}</span>
                <span className="text-xs font-semibold text-gray-400">/ {stats.total}</span>
              </p>
              <p className="text-[11px] text-gray-400">{pct(card.val)}% of total</p>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/80 overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${pct(card.val)}%`, backgroundColor: card.bar }} />
            </div>
          </div>
        ))}

        <div className="rounded-xl p-4 bg-[#1D6FF2] text-white space-y-2.5 flex flex-col justify-between shadow-xs">
          <span className="self-start px-2.5 py-0.5 rounded-full bg-white/25 text-[10px] font-bold uppercase">
            TOTAL
          </span>
          <div>
            <p className="text-2xl font-extrabold">{stats.total}</p>
            <p className="text-[11px] text-white/85">Total Units</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TlDynamicPricingSection;

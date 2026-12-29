import {
  BarChart3,
  Calendar,
  Check,
  ChevronDown,
  ClipboardList,
  PhoneCall,
  TrendingUp,
  X,
} from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { INVENTORY_PROJECT_CONTEXTS } from '../../constants/tlInventory.constants';

interface TlInventoryHeaderSectionProps {
  projectContext: { location: string; project: string; projectName: string };
  onSelectProjectIndex: (index: number) => void;
  onOpenSummary: () => void;
}

const STAT_CARDS = [
  { id: 'sold', label: 'Units Sold', value: '275', sub: '/280', trend: '+5.2%', bg: 'from-[#E6F0FF] to-[#F3F8FF] border-[#D9E8FF]', iconBg: 'bg-[#2B7FFF]', icon: PhoneCall },
  { id: 'avail', label: 'Units Available', value: '5', trend: '+5.2%', bg: 'from-[#EFE6FF] to-[#F8F3FF] border-[#E4D5FF]', iconBg: 'bg-[#8B5CF6]', icon: Check },
  { id: 'carpet-sold', label: 'Carpet Area Sold', value: '3600', sub: 'sq.ft', bg: 'from-[#FFE5F1] to-[#FFF3F9] border-[#FFD1E6]', iconBg: 'bg-[#EC4899]', icon: ClipboardList },
  { id: 'carpet-total', label: 'Total Carpet Area', value: '5800', sub: 'sq.ft', bg: 'from-[#FFEBDC] to-[#FFF5ED] border-[#FFD8BD]', iconBg: 'bg-[#F97316]', icon: X },
];

const TlInventoryHeaderSection = ({
  projectContext,
  onSelectProjectIndex,
  onOpenSummary,
}: TlInventoryHeaderSectionProps) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {STAT_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.id}
              className={cn(
                'rounded-2xl px-5 py-4 bg-gradient-to-br border shadow-2xs flex items-center justify-between gap-3',
                card.bg
              )}
            >
              <div className="space-y-1 min-w-0">
                <p className="text-xs font-semibold text-gray-700 truncate">{card.label}</p>
                <div className="flex items-baseline gap-1.5 flex-wrap">
                  <span className="text-2xl font-extrabold text-[#1E142D]">{card.value}</span>
                  {card.sub && (
                    <span className="text-xs font-bold text-[#1E142D]/80">{card.sub}</span>
                  )}
                  {card.trend && (
                    <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-emerald-100/90 text-emerald-700 text-[11px] font-bold">
                      <TrendingUp className="w-3 h-3" />
                      {card.trend}
                    </span>
                  )}
                </div>
              </div>
              <div className={cn('w-10 h-10 rounded-xl text-white flex items-center justify-center shrink-0', card.iconBg)}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-2xl px-5 py-3.5 border border-gray-100 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1 min-w-0">
          <div className="sm:border-r sm:border-gray-100 sm:pr-4">
            <p className="text-[11px] font-medium text-[#A18BB8]">Location</p>
            <p className="text-base font-bold text-[#1E142D]">{projectContext.location}</p>
          </div>
          <div className="sm:border-r sm:border-gray-100 sm:pr-4">
            <p className="text-[11px] font-medium text-[#A18BB8]">Project</p>
            <p className="text-base font-bold text-[#1E142D]">{projectContext.project}</p>
          </div>
          <Popover>
            <PopoverTrigger asChild>
              <button type="button" className="text-left group">
                <p className="text-[11px] font-medium text-[#A18BB8]">Project Name</p>
                <p className="text-base font-bold text-[#1E142D] inline-flex items-center gap-1.5 group-hover:text-[#60337C]">
                  <span>{projectContext.projectName}</span>
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </p>
              </button>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-56 p-1.5 rounded-xl bg-white shadow-xl border border-gray-100">
              {INVENTORY_PROJECT_CONTEXTS.map((ctx, idx) => (
                <button
                  key={ctx.projectName}
                  type="button"
                  onClick={() => onSelectProjectIndex(idx)}
                  className={cn(
                    'w-full px-3 py-2 rounded-lg text-left text-xs font-semibold transition-colors',
                    ctx.projectName === projectContext.projectName
                      ? 'bg-[#EFE6FA] text-[#60337C]'
                      : 'text-gray-700 hover:bg-gray-50'
                  )}
                >
                  {ctx.projectName} ({ctx.location})
                </button>
              ))}
            </PopoverContent>
          </Popover>
        </div>

        <button
          type="button"
          aria-label="Project schedule"
          className="w-10 h-10 rounded-xl bg-[#EFE6FA] text-[#60337C] hover:bg-[#E4D5F7] flex items-center justify-center shrink-0 transition-colors"
        >
          <Calendar className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center justify-between gap-3 flex-wrap pt-1">
        <h2 className="text-base sm:text-lg font-bold text-[#1E142D]">
          {projectContext.projectName}
        </h2>
        <button
          type="button"
          onClick={onOpenSummary}
          className="h-9 px-4 rounded-lg bg-[#60337C] hover:bg-[#4D2666] text-white text-xs font-semibold inline-flex items-center gap-2 shadow-xs transition-colors"
        >
          <BarChart3 className="w-3.5 h-3.5" />
          <span>View Inventory Summary</span>
        </button>
      </div>
    </div>
  );
};

export default TlInventoryHeaderSection;

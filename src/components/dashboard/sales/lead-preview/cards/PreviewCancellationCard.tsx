import React from 'react';
import { AlertTriangle, ExternalLink, ChevronDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface PreviewCancellationCardProps {
  isOpen: boolean;
  onToggle: () => void;
  onOpenFullPage: () => void;
}

/** Cancellation accordion card inside LeadPreviewPanel. */
export const PreviewCancellationCard: React.FC<PreviewCancellationCardProps> = ({
  isOpen,
  onToggle,
  onOpenFullPage,
}) => (
  <div className="bg-[#FFF4F4] border border-red-200/80 rounded-2xl overflow-hidden transition-all duration-300">
    <div
      onClick={onToggle}
      className="px-4 py-3.5 flex items-center justify-between cursor-pointer select-none hover:bg-red-100/40 transition-colors"
    >
      <div className="flex items-center gap-3">
        <AlertTriangle className="w-4 h-4 text-red-600" />
        <span className="text-sm font-black text-red-900">Cancellation</span>
      </div>
      <div className="flex items-center gap-2.5">
        <Badge className="bg-red-100 text-red-700 hover:bg-red-100 font-bold text-[11px] px-2.5 py-0.5 rounded-full border-none">
          Cancelled
        </Badge>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpenFullPage();
          }}
          className="text-red-400 hover:text-red-700 transition-colors p-1"
          title="Open full page"
        >
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
        <ChevronDown className={cn("w-4 h-4 text-red-500 transition-transform duration-300", isOpen && "rotate-180")} />
      </div>
    </div>

    {isOpen && (
      <div className="px-5 pb-5 pt-3 border-t border-red-200/60 animate-in fade-in duration-200 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-4 gap-x-3">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-red-900/60 uppercase tracking-widest">Cancellation Reason</p>
            <p className="text-xs font-bold text-red-950 leading-relaxed">
              Budget mismatch — client unwilling to proceed at current price point.
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-red-900/60 uppercase tracking-widest">Stage at Cancellation</p>
            <span className="inline-block px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-bold border border-red-200/60">
              Cancelled at Payment Stage
            </span>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-red-900/60 uppercase tracking-widest">Cancellation Date</p>
            <p className="text-xs font-bold text-red-950">15/10/2025</p>
          </div>
        </div>
      </div>
    )}
  </div>
);

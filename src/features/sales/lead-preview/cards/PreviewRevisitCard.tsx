import React from 'react';
import { RotateCcw, ExternalLink, ChevronDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { FieldItem } from '@/features/sales/lead-preview/LeadPreviewPrimitives';

interface PreviewRevisitCardProps {
  isOpen: boolean;
  onToggle: () => void;
  onOpenFullPage: () => void;
}

/** Revisit accordion card inside LeadPreviewPanel. */
export const PreviewRevisitCard: React.FC<PreviewRevisitCardProps> = ({
  isOpen,
  onToggle,
  onOpenFullPage,
}) => (
  <div className="bg-[#FBF5FF] border border-purple-100/80 rounded-2xl overflow-hidden transition-all duration-300">
    <div
      onClick={onToggle}
      className="px-4 py-3.5 flex items-center justify-between cursor-pointer select-none hover:bg-purple-50/40 transition-colors"
    >
      <div className="flex items-center gap-3">
        <RotateCcw className="w-4 h-4 text-[#60337C]" />
        <span className="text-sm font-black text-[#60337C]">Revisit</span>
      </div>
      <div className="flex items-center gap-2.5">
        <Badge className="bg-slate-100 text-slate-600 hover:bg-slate-100 font-bold text-[11px] px-2.5 py-0.5 rounded-full border-none">
          Not Scheduled
        </Badge>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpenFullPage();
          }}
          className="text-purple-400 hover:text-purple-700 transition-colors p-1"
          title="Open full page"
        >
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
        <ChevronDown className={cn("w-4 h-4 text-gray-500 transition-transform duration-300", isOpen && "rotate-180")} />
      </div>
    </div>

    {isOpen && (
      <div className="px-5 pb-5 pt-3 border-t border-purple-100/60 animate-in fade-in duration-200">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-3">
          <FieldItem label="Revisit Scheduled" value="No" />
          <div className="space-y-1">
            <p className="text-[10px] font-black text-[#60337C]/60 uppercase tracking-widest">Status</p>
            <span className="inline-block px-2.5 py-0.5 bg-amber-100 text-amber-700 rounded-full text-xs font-black">Pending</span>
          </div>
          <FieldItem label="Scheduled Date" value="" />
          <FieldItem label="Assigned Agent" value="" />
        </div>
      </div>
    )}
  </div>
);

import React from 'react';
import { Calendar, ExternalLink, ChevronDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { FieldItem } from '@/features/sales/lead-preview/LeadPreviewPrimitives';

interface PreviewVisitCardProps {
  isOpen: boolean;
  onToggle: () => void;
  onOpenFullPage: () => void;
}

/** Visit accordion card inside LeadPreviewPanel. */
export const PreviewVisitCard: React.FC<PreviewVisitCardProps> = ({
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
        <Calendar className="w-4 h-4 text-[#60337C]" />
        <span className="text-sm font-black text-[#60337C]">Visit</span>
      </div>
      <div className="flex items-center gap-2.5">
        <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 font-bold text-[11px] px-2.5 py-0.5 rounded-full border-none">
          Scheduled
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
          <div className="space-y-1">
            <p className="text-[10px] font-black text-[#60337C]/60 uppercase tracking-widest">Visit Scheduled</p>
            <span className="inline-block px-2.5 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-xs font-black">Yes</span>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-[#60337C]/60 uppercase tracking-widest">Status</p>
            <span className="inline-block px-2.5 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-xs font-black">Confirmed</span>
          </div>
          <FieldItem label="Scheduled Date" value="16 Jan 2026, 11:00 AM" />
          <FieldItem label="Assigned Agent" value="Sanjana Maurya" />
        </div>
      </div>
    )}
  </div>
);

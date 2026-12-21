import React from 'react';
import { Building, ExternalLink, ChevronDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { FieldItem } from '@/features/sales/lead-preview/LeadPreviewPrimitives';

interface PreviewRegistrationCardProps {
  isOpen: boolean;
  onToggle: () => void;
  onOpenFullPage: () => void;
}

/** Registration accordion card inside LeadPreviewPanel. */
export const PreviewRegistrationCard: React.FC<PreviewRegistrationCardProps> = ({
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
        <Building className="w-4 h-4 text-[#60337C]" />
        <span className="text-sm font-black text-[#60337C]">Registration</span>
      </div>
      <div className="flex items-center gap-2.5">
        <Badge className="bg-slate-100 text-slate-600 hover:bg-slate-100 font-bold text-[11px] px-2.5 py-0.5 rounded-full border-none">
          Not Registered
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
          <FieldItem label="Registration Status" value="Not Registered" />
          <FieldItem label="Registration Date" value="" />
          <FieldItem label="Document No" value="" />
          <FieldItem label="Stamp Duty Paid" value="" />
          <FieldItem label="Registration Office" value="" />
        </div>
      </div>
    )}
  </div>
);

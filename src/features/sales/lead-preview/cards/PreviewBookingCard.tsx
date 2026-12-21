import React from 'react';
import { Bookmark, FileText, ExternalLink, ChevronDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { FieldItem, SectionSubHeader } from '@/features/sales/lead-preview/LeadPreviewPrimitives';

interface PreviewBookingCardProps {
  isOpen: boolean;
  onToggle: () => void;
  onOpenFullPage: () => void;
}

/** Booking accordion card inside LeadPreviewPanel. */
export const PreviewBookingCard: React.FC<PreviewBookingCardProps> = ({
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
        <Bookmark className="w-4 h-4 text-[#60337C]" />
        <span className="text-sm font-black text-[#60337C]">Booking</span>
      </div>
      <div className="flex items-center gap-2.5">
        <Badge className="bg-slate-100 text-slate-600 hover:bg-slate-100 font-bold text-[11px] px-2.5 py-0.5 rounded-full border-none">
          Not Booked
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
      <div className="px-5 pb-5 pt-3 space-y-4 border-t border-purple-100/60 animate-in fade-in duration-200">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-3">
          <FieldItem label="Flat / Unit Booked" value="" />
          <FieldItem label="Car Parking Total" value="No" />
          <FieldItem label="Configuration" value="" />
          <FieldItem label="Carpet Area" value="" />
          <FieldItem label="Booking Rate" value="" />
          <div className="space-y-1 md:col-span-2">
            <p className="text-[10px] font-black text-[#60337C]/60 uppercase tracking-widest">Booking Form</p>
            <button className="flex items-center gap-1.5 px-3 py-1 bg-purple-50 border border-purple-200 text-purple-800 rounded-full text-xs font-black hover:bg-purple-100 transition-colors">
              <FileText className="w-3.5 h-3.5 text-purple-600" />
              Booking Form.pdf
            </button>
          </div>
        </div>

        <SectionSubHeader title="Booking Details" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-3">
          <FieldItem label="Name of Booking" value="" />
          <FieldItem label="Date of Interest Expressed" value="" />
          <FieldItem label="Agreement Date" value="" />
          <FieldItem label="Token Amount Date" value="" />
        </div>
      </div>
    )}
  </div>
);

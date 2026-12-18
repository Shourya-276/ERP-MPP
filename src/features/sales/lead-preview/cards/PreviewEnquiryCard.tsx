import React from 'react';
import { ClipboardList, ExternalLink, ChevronDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { FieldItem, SectionSubHeader } from '@/features/sales/lead-preview/LeadPreviewPrimitives';

interface PreviewEnquiryCardProps {
  isOpen: boolean;
  onToggle: () => void;
  onOpenFullPage: () => void;
}

/** Lead Enquiry Info accordion card inside LeadPreviewPanel. */
export const PreviewEnquiryCard: React.FC<PreviewEnquiryCardProps> = ({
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
        <ClipboardList className="w-4 h-4 text-[#60337C]" />
        <span className="text-sm font-black text-[#60337C]">Lead Enquiry Info</span>
      </div>
      <div className="flex items-center gap-2.5">
        <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 font-bold text-[11px] px-2.5 py-0.5 rounded-full border-none">
          Active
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
      <div className="px-5 pb-5 pt-2 space-y-4 border-t border-purple-100/60 animate-in fade-in duration-200">
        {/* Main Enquiry Info Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-3">
          <FieldItem label="Gender" value="Male" />
          <FieldItem label="Date of Birth" value="" />
          <FieldItem label="Lead Source" value="99 Acres" />
          <FieldItem label="Sub-Source" value="The Avenue" />
          <FieldItem label="Marital Status" value="" />
          <FieldItem label="Anniversary Date" value="" />
          <FieldItem label="Enquired For" value="" />
          <FieldItem label="Purpose" value="" />
          <FieldItem label="Buyer" value="" />
          <FieldItem label="Payment Plan" value="" />
        </div>

        {/* Details */}
        <SectionSubHeader title="Details" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-3">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-[#60337C]/60 uppercase tracking-widest">Project</p>
            <span className="inline-block px-2.5 py-0.5 bg-[#FFF6D8] border border-[#FFE7A5] text-[#60337C] rounded-full text-xs font-black">
              Swastik Legacy
            </span>
          </div>
          <FieldItem label="Project Type" value="Residential" />
          <FieldItem label="Property Sub-Type" value="Flat" />
          <FieldItem label="BHK" value="1 BHK" />
          <FieldItem label="BHK Type" value="Others" />
          <FieldItem label="Min. Budget" value="INR 2.35 Cr" />
          <FieldItem label="Max. Budget" value="INR 2.35 Cr" />
        </div>

        {/* Location */}
        <SectionSubHeader title="Location" />
        <p className="text-xs font-bold text-[#60337C]">Chembur East, Central Mumbai, India</p>

        {/* Others */}
        <SectionSubHeader title="Others" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-3">
          <FieldItem label="Agency Name" value="" />
          <FieldItem label="Assign From" value="Vipul Shah" />
          <FieldItem label="Company Name" value="" />
          <FieldItem label="Optional Number" value="" />
          <FieldItem label="Carpet Area" value="" />
          <FieldItem label="Built-Up Area" value="" />
          <FieldItem label="Saleable Area" value="" />
          <FieldItem label="Saleable Rate" value="" />
          <FieldItem label="Possession Needed By" value="" />
          <FieldItem label="Referral Email" value="" />
          <FieldItem label="Serial Number" value="TH00000084NA" />
          <FieldItem label="Sourcing Manager" value="" />
          <FieldItem label="Closing Manager" value="" />
          <FieldItem label="Channel Partner Name" value="" />
          <FieldItem label="Campaign Name" value="" />
          <FieldItem label="Profession" value="" />
          <FieldItem label="Customer Location" value="" />
        </div>

        {/* Facebook Info */}
        <SectionSubHeader title="Facebook Info" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-3">
          <FieldItem label="Ad ID" value="" />
          <FieldItem label="Ad Name" value="" />
          <FieldItem label="Ad Set ID" value="" />
          <FieldItem label="Ad Set Name" value="" />
          <FieldItem label="Page ID" value="" />
          <FieldItem label="Campaign ID" value="" />
          <FieldItem label="Campaign Name" value="" />
          <FieldItem label="Ad Account ID" value="" />
          <FieldItem label="Ad Account Name" value="" />
          <FieldItem label="Name" value="Vipul Shah" />
          <FieldItem label="Facebook ID" value="" />
        </div>

        {/* Other Project Booked */}
        <div className="bg-[#FFF9E7] border border-[#FFE7A5] rounded-2xl p-4 space-y-3">
          <p className="text-[10px] font-black text-amber-900 uppercase tracking-widest">Other Project Booked</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-3">
            <FieldItem label="Booked With Other Project" value="Yes" />
            <FieldItem label="Project Name" value="" />
            <FieldItem label="Booked Rate" value="" />
            <FieldItem label="Builder / Developer" value="" />
          </div>
        </div>
      </div>
    )}
  </div>
);

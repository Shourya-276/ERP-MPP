/**
 * @file LeadEnquirySection.tsx
 * @description Lead Enquiry Info overview section for `LeadExpandedPage`.
 */
import React from 'react';
import { FileText } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { FieldGroup, SectionHeading } from './LeadExpandedPrimitives';

/** Displays enquiry metadata, property details, location, Facebook attribution, and other project bookings. */
export const LeadEnquirySection: React.FC = () => (
  <div className="space-y-6 animate-in fade-in duration-200">
    <div className="flex items-center justify-between border-b border-purple-50 pb-4">
      <div className="flex items-center gap-3">
        <FileText className="w-5 h-5 text-[#60337C]" />
        <h3 className="text-base font-black text-[#60337C]">Lead Enquiry Info</h3>
      </div>
      <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 font-bold text-xs px-3 py-0.5 rounded-full border-none">
        Active
      </Badge>
    </div>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-4">
      <FieldGroup label="Gender" value="Male" />
      <FieldGroup label="Date of Birth" value="" />
      <FieldGroup label="Marital Status" value="" />
      <FieldGroup label="Anniversary Date" value="" />
      <FieldGroup label="Lead Source" value="99 Acres" />
      <FieldGroup label="Sub-Source" value="The Avenue" />
      <FieldGroup label="Enquired For" value="" />
      <FieldGroup label="Purpose" value="" />
      <FieldGroup label="Buyer" value="" />
      <FieldGroup label="Payment Plan" value="" />
    </div>

    <SectionHeading title="DETAILS" />
    <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-4">
      <div className="space-y-1">
        <p className="text-[10px] font-black text-[#60337C]/60 uppercase tracking-widest">Project</p>
        <span className="inline-block px-3 py-1 bg-purple-50 border border-purple-200 text-[#60337C] rounded-full text-xs font-black">
          Swastik Legacy
        </span>
      </div>
      <FieldGroup label="Project Type" value="Residential" />
      <FieldGroup label="Property Sub-Type" value="Flat" />
      <FieldGroup label="BHK" value="3 BHK" />
      <FieldGroup label="BHK Type" value="Others" />
      <FieldGroup label="Min. Budget" value="INR 2.35 Cr" />
      <FieldGroup label="Max. Budget" value="INR 2.35 Cr" />
    </div>

    <SectionHeading title="LOCATION" />
    <p className="text-xs font-bold text-[#60337C]">Chembur East, Central Mumbai, India</p>

    <SectionHeading title="OTHERS" />
    <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-4">
      <FieldGroup label="Agency Name" value="" />
      <FieldGroup label="Assign From" value="Vipul Shah" />
      <FieldGroup label="Company Name" value="" />
      <FieldGroup label="Referral Number" value="" />
      <FieldGroup label="Carpet Area" value="" />
      <FieldGroup label="Built-Up Area" value="" />
      <FieldGroup label="Saleable Area" value="" />
      <FieldGroup label="Deleted Date" value="" />
      <FieldGroup label="Possession Needed By" value="" />
      <FieldGroup label="Referral Email" value="" />
      <FieldGroup label="Serial Number" value="TH0000005156" />
      <FieldGroup label="Sourcing Manager" value="" />
      <FieldGroup label="Closing Manager" value="" />
      <FieldGroup label="Channel Partner Name" value="" />
      <FieldGroup label="Campaign Name" value="" />
      <FieldGroup label="Profession" value="" />
      <FieldGroup label="Customer Location" value="" />
    </div>

    <SectionHeading title="FACEBOOK INFO" />
    <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-4">
      <FieldGroup label="Ad ID" value="" />
      <FieldGroup label="Ad Name" value="" />
      <FieldGroup label="Ad Set ID" value="" />
      <FieldGroup label="Ad Set Name" value="" />
      <FieldGroup label="Page ID" value="" />
      <FieldGroup label="Campaign ID" value="" />
      <FieldGroup label="Campaign Name" value="" />
      <FieldGroup label="Ad Account ID" value="" />
      <FieldGroup label="Ad Account Name" value="" />
      <FieldGroup label="Name" value="Vipul Shah" />
      <FieldGroup label="Facebook ID" value="" />
    </div>

    <div className="bg-[#FFF9E7] border border-[#FFE7A5] rounded-2xl p-5 space-y-3">
      <p className="text-[10px] font-black text-amber-900 uppercase tracking-widest">OTHER PROJECT BOOKED</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-4">
        <div className="space-y-1">
          <p className="text-[10px] font-black text-[#60337C]/60 uppercase tracking-widest">Booked With Other Project</p>
          <span className="inline-block px-2.5 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs font-bold">No</span>
        </div>
        <FieldGroup label="Project Name" value="" />
        <FieldGroup label="Booked Rate" value="" />
        <FieldGroup label="Builder / Developer" value="" />
      </div>
    </div>
  </div>
);

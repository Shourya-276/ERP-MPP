/**
 * @file LeadBookingSection.tsx
 * @description Unit booking overview section for `LeadExpandedPage`.
 */
import React from 'react';
import { Bookmark, FileText, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { FieldGroup, SectionHeading } from './LeadExpandedPrimitives';

/** Displays booking summary, booking form link, and booking milestone dates. */
export const LeadBookingSection: React.FC = () => (
  <div className="space-y-6 animate-in fade-in duration-200">
    <div className="flex items-center justify-between border-b border-purple-50 pb-4">
      <div className="flex items-center gap-3">
        <Bookmark className="w-5 h-5 text-[#60337C]" />
        <h3 className="text-base font-black text-[#60337C]">Booking</h3>
      </div>
      <Badge className="bg-slate-100 text-slate-600 font-bold text-xs px-3 py-0.5 rounded-full border-none">
        Not Booked
      </Badge>
    </div>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-4">
      <FieldGroup label="Flat / Unit Booked" value="" />
      <div className="space-y-1">
        <p className="text-[10px] font-black text-[#60337C]/60 uppercase tracking-widest">Car Parking Taken</p>
        <span className="inline-block px-2.5 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs font-bold">No</span>
      </div>
      <FieldGroup label="Configuration" value="" />
      <FieldGroup label="Carpet Area" value="" />
    </div>

    <div className="space-y-2">
      <p className="text-[10px] font-black text-[#60337C]/60 uppercase tracking-widest">Booking Form</p>
      <button className="flex items-center gap-2 px-3.5 py-1.5 bg-purple-50 border border-purple-200 text-purple-800 rounded-full text-xs font-bold hover:bg-purple-100 transition-colors">
        <FileText className="w-3.5 h-3.5 text-purple-600" />
        Booking_Form.pdf
        <ExternalLink className="w-3 h-3 text-purple-500" />
      </button>
    </div>

    <SectionHeading title="BOOKING DETAILS" />
    <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-4">
      <FieldGroup label="Date of Booking" value="" />
      <FieldGroup label="Date of Interest Expressed" value="" />
      <FieldGroup label="Agreement Date" value="" />
      <FieldGroup label="Token Amount Date" value="" />
    </div>
  </div>
);

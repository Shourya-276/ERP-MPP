/**
 * @file LeadVisitSection.tsx
 * @description Site visit overview section for `LeadExpandedPage`.
 */
import React from 'react';
import { Calendar, MessageCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { FieldGroup } from './LeadExpandedPrimitives';

/** Displays scheduled site visit status, timing, agent, and confirmation note. */
export const LeadVisitSection: React.FC = () => (
  <div className="space-y-6 animate-in fade-in duration-200">
    <div className="flex items-center justify-between border-b border-purple-50 pb-4">
      <div className="flex items-center gap-3">
        <Calendar className="w-5 h-5 text-[#4A1D59]" />
        <h3 className="text-base font-black text-[#60337C]">Visit</h3>
      </div>
      <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 font-bold text-xs px-3 py-0.5 rounded-full border-none">
        Scheduled
      </Badge>
    </div>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-4">
      <div className="space-y-1">
        <p className="text-[10px] font-black text-[#60337C]/60 uppercase tracking-widest">Visit Scheduled</p>
        <span className="inline-block px-2.5 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-xs font-black">Yes</span>
      </div>
      <div className="space-y-1">
        <p className="text-[10px] font-black text-[#60337C]/60 uppercase tracking-widest">Status</p>
        <span className="inline-block px-2.5 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-xs font-black">Confirmed</span>
      </div>
      <FieldGroup label="Scheduled Date" value="15 Jan 2026, 11:00 AM" />
      <FieldGroup label="Assigned Agent" value="Sanjana Maurya" />
    </div>

    <div className="bg-[#FFF9E7] border border-[#FFE7A5] rounded-2xl p-4 flex items-center gap-3 text-amber-950 text-xs font-bold">
      <MessageCircle className="w-4 h-4 text-amber-700 shrink-0" />
      <span>Client confirmed visit via WhatsApp. Will arrive at site office.</span>
    </div>
  </div>
);

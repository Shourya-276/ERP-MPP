/**
 * @file LeadRevisitSection.tsx
 * @description Site revisit overview section for `LeadExpandedPage`.
 */
import React from 'react';
import { RotateCcw } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { FieldGroup } from './LeadExpandedPrimitives';

/** Displays site revisit scheduling status and assigned agent. */
export const LeadRevisitSection: React.FC = () => (
  <div className="space-y-6 animate-in fade-in duration-200">
    <div className="flex items-center justify-between border-b border-purple-50 pb-4">
      <div className="flex items-center gap-3">
        <RotateCcw className="w-5 h-5 text-[#4A1D59]" />
        <h3 className="text-base font-black text-[#60337C]">Revisit</h3>
      </div>
      <Badge className="bg-slate-100 text-slate-600 font-bold text-xs px-3 py-0.5 rounded-full border-none">
        Not Scheduled
      </Badge>
    </div>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-4">
      <FieldGroup label="Revisit Scheduled" value="No" />
      <div className="space-y-1">
        <p className="text-[10px] font-black text-[#60337C]/60 uppercase tracking-widest">Status</p>
        <span className="inline-block px-2.5 py-0.5 bg-amber-100 text-amber-700 rounded-full text-xs font-black">Pending</span>
      </div>
      <FieldGroup label="Scheduled Date" value="" />
      <FieldGroup label="Assigned Agent" value="" />
    </div>
  </div>
);

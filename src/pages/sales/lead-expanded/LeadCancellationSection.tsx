/**
 * @file LeadCancellationSection.tsx
 * @description Cancellation record overview section for `LeadExpandedPage`.
 */
import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

/** Displays cancellation reason, stage at cancellation, and cancellation date. */
export const LeadCancellationSection: React.FC = () => (
  <div className="space-y-6 animate-in fade-in duration-200 bg-[#FFF4F4] -m-6 md:-m-8 p-6 md:p-8 rounded-3xl border border-red-200/80">
    <div className="flex items-center justify-between border-b border-red-200/60 pb-4">
      <div className="flex items-center gap-3">
        <AlertTriangle className="w-5 h-5 text-red-600" />
        <h3 className="text-base font-black text-red-900">Cancellation Record</h3>
      </div>
      <Badge className="bg-red-100 text-red-700 font-bold text-xs px-3 py-0.5 rounded-full border-none">
        Cancelled
      </Badge>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-y-5 gap-x-4">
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
);

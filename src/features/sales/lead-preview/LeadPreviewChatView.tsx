import React from 'react';
import { Paperclip } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface LeadPreviewChatViewProps {
  leadName?: string;
  chatTarget: string;
  onChatTargetChange: (target: string) => void;
}

/** WhatsApp message composer view inside LeadPreviewPanel. */
export const LeadPreviewChatView: React.FC<LeadPreviewChatViewProps> = ({
  leadName,
  chatTarget,
  onChatTargetChange,
}) => (
  <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
    <div className="bg-white rounded-[24px] p-6 shadow-sm border border-gray-100">
      <p className="text-lg font-black text-[#60337C]">
        <span className="opacity-60 font-bold">Lead:</span> {leadName}
      </p>
    </div>
    <div className="flex gap-4">
      {['Lead', 'Project'].map(pill => (
        <button
          key={pill}
          onClick={() => onChatTargetChange(pill)}
          className={cn(
            "px-8 py-2.5 rounded-full text-xs font-black transition-all border-2",
            chatTarget === pill ? "bg-[#FFF6D8] border-[#FFE7A5] text-[#60337C]" : "bg-white border-gray-100 text-gray-400"
          )}
        >
          {pill}
        </button>
      ))}
    </div>
    <div className="space-y-3">
      <p className="text-base font-black text-[#60337C] tracking-tight">Select Template</p>
      <Select>
        <SelectTrigger className="h-14 bg-gray-100/50 border-none rounded-2xl px-6 font-bold text-gray-500 focus:ring-0">
          <SelectValue placeholder="Select Template" />
        </SelectTrigger>
        <SelectContent className="rounded-2xl border-gray-100 shadow-xl">
          <SelectItem value="site-visit">Site Visit Reminder</SelectItem>
          <SelectItem value="follow-up">General Follow-up</SelectItem>
          <SelectItem value="cost-sheet">Share Cost Sheet</SelectItem>
        </SelectContent>
      </Select>
    </div>
    <div className="space-y-3">
      <p className="text-base font-black text-[#60337C] tracking-tight">Message</p>
      <div className="bg-[#FFF9E7] border border-[#FFE7A5]/40 rounded-3xl p-8 space-y-6 min-h-[240px]">
        <p className="text-sm font-bold text-gray-400 leading-relaxed">
          Ex. Dear Nichola ferrell, As per our telephonic Discussion your site visit is confirm.This is a reminder message please confirm the time sir.
        </p>
        <p className="text-sm font-bold text-gray-400">Thank you</p>
        <div className="space-y-0">
          <p className="text-sm font-bold text-gray-400">Regards,</p>
          <p className="text-sm font-bold text-gray-400">Vikram Surelia</p>
        </div>
      </div>
    </div>
    <button className="flex items-center gap-3 px-6 py-3 rounded-xl border-2 border-[#60337C] text-[#60337C] font-black text-xs uppercase tracking-widest hover:bg-purple-50 transition-all active:scale-95">
      <Paperclip className="w-4 h-4" />
      Attachment
    </button>
  </div>
);

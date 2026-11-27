/**
 * @file LeadChatView.tsx
 * @description WhatsApp message composer view for `LeadExpandedPage`.
 */
import React from 'react';
import { Paperclip } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface LeadChatViewProps {
  leadName: string;
  chatTarget: string;
  onChatTargetChange: (target: string) => void;
  onCancel: () => void;
}

const CHAT_TARGETS = ['Lead', 'Project'] as const;

/** WhatsApp messaging panel with Lead/Project target toggle and template preview. */
export const LeadChatView: React.FC<LeadChatViewProps> = ({
  leadName,
  chatTarget,
  onChatTargetChange,
  onCancel,
}) => (
  <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
    {/* Lead Name Card */}
    <div className="bg-white rounded-3xl p-6 shadow-xs border border-purple-100/70">
      <p className="text-base font-black text-[#371D45]">
        <span className="opacity-60 font-bold">Lead:</span> {leadName}
      </p>
    </div>

    {/* WhatsApp Chat Card */}
    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-purple-100/70 space-y-6">
      {/* Lead / Project toggle */}
      <div className="flex gap-4">
        {CHAT_TARGETS.map((pill) => (
          <button
            key={pill}
            onClick={() => onChatTargetChange(pill)}
            className={cn(
              'px-8 py-2.5 rounded-full text-xs font-black transition-all border-2 cursor-pointer',
              chatTarget === pill
                ? 'bg-[#FFF6D8] border-[#FFE7A5] text-[#371D45]'
                : 'bg-white border-gray-100 text-gray-400 hover:border-purple-200'
            )}
          >
            {pill}
          </button>
        ))}
      </div>

      {/* Select Template */}
      <div className="space-y-2">
        <p className="text-sm font-black text-[#371D45] tracking-tight">Select Template</p>
        <Select>
          <SelectTrigger className="h-12 bg-gray-100/50 border-none rounded-2xl px-5 font-bold text-gray-500 focus:ring-0 text-xs">
            <SelectValue placeholder="Select Template" />
          </SelectTrigger>
          <SelectContent className="rounded-2xl border-gray-100 shadow-xl">
            <SelectItem value="site-visit">Site Visit Reminder</SelectItem>
            <SelectItem value="follow-up">General Follow-up</SelectItem>
            <SelectItem value="cost-sheet">Share Cost Sheet</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Message Preview */}
      <div className="space-y-2">
        <p className="text-sm font-black text-[#371D45] tracking-tight">Message</p>
        <div className="bg-[#FFF9E7] border border-[#FFE7A5]/40 rounded-3xl p-6 space-y-4 min-h-[200px]">
          <p className="text-xs font-bold text-gray-400 leading-relaxed">
            Ex. Dear {leadName}, As per our telephonic Discussion your site visit is confirm. This is a reminder message please confirm the time sir.
          </p>
          <p className="text-xs font-bold text-gray-400">Thank you</p>
          <div>
            <p className="text-xs font-bold text-gray-400">Regards,</p>
            <p className="text-xs font-bold text-gray-400">Vikram Surelia</p>
          </div>
        </div>
      </div>

      {/* Attachment + Send */}
      <div className="flex items-center justify-between pt-2">
        <button className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl border-2 border-[#371D45] text-[#371D45] font-black text-xs uppercase tracking-widest hover:bg-purple-50 transition-all active:scale-95 cursor-pointer">
          <Paperclip className="w-4 h-4" />
          Attachment
        </button>
        <Button
          onClick={onCancel}
          variant="outline"
          className="text-xs font-bold text-gray-500 border-gray-200 rounded-xl hover:bg-gray-50"
        >
          Cancel
        </Button>
      </div>
    </div>

    {/* Send Message footer */}
    <div className="bg-white rounded-3xl p-5 shadow-xs border border-purple-100/70">
      <Button className="w-full h-12 rounded-2xl bg-[#371D45] hover:bg-[#25132F] text-white font-black text-sm tracking-tight shadow-lg active:scale-[0.98] transition-all">
        Send Message
      </Button>
    </div>
  </div>
);

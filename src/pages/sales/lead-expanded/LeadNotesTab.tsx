/**
 * @file LeadNotesTab.tsx
 * @description Notes tab view with existing notes list and speech-to-text composer for `LeadExpandedPage`.
 */
import React from 'react';
import { Mic, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

interface LeadNotesTabProps {
  notesText: string;
  onNotesTextChange: (text: string) => void;
  isListening: boolean;
  onMicClick: () => void;
}

/** Displays lead notes along with a text + voice-note composer. */
export const LeadNotesTab: React.FC<LeadNotesTabProps> = ({
  notesText,
  onNotesTextChange,
  isListening,
  onMicClick,
}) => (
  <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-purple-100/70 space-y-6">
      <h3 className="text-base font-black text-[#60337C] tracking-tight">Notes</h3>
      <div className="bg-[#FFF9E7] border border-[#FFE7A5]/40 rounded-2xl p-4 space-y-2">
        <p className="text-xs font-black text-[#60337C]">Sanjana Maurya</p>
        <p className="text-xs font-bold text-gray-600">Not interested</p>
        <p className="text-[10px] font-bold text-gray-400 text-right">16-12-2024 • 01:24 PM</p>
      </div>

      <div className="pt-4 border-t border-gray-100">
        <div className="relative bg-white border border-gray-200 rounded-[20px] p-2 flex items-center gap-3 shadow-xs focus-within:ring-2 focus-within:ring-purple-100 focus-within:border-purple-300 transition-all">
          <Textarea
            value={notesText}
            onChange={(e) => onNotesTextChange(e.target.value)}
            placeholder="Type here"
            className="flex-1 min-h-[48px] max-h-[120px] border-none focus-visible:ring-0 resize-none py-2.5 px-3 font-semibold text-xs text-gray-700 placeholder:text-gray-400 shadow-none"
          />
          <div className="flex items-center gap-3 shrink-0 pr-1">
            <button
              type="button"
              onClick={onMicClick}
              className={cn(
                'p-2 text-[#60337C] hover:bg-purple-50 rounded-xl transition-all cursor-pointer',
                isListening && 'text-red-500 bg-red-50 animate-pulse'
              )}
              title={isListening ? 'Listening...' : 'Voice Note'}
            >
              <Mic className="w-5 h-5" />
            </button>
            <Button className="h-10 w-10 md:h-11 md:w-11 rounded-xl bg-[#60337C] hover:bg-[#25132F] text-white p-0 flex items-center justify-center shrink-0 shadow-md active:scale-95 transition-all">
              <Check className="w-5 h-5 stroke-[2.5]" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

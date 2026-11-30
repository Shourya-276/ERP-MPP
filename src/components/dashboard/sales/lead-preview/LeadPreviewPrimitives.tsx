import React from 'react';
import { cn } from '@/lib/utils';

export const FieldItem = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="space-y-1">
    <p className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">{label}</p>
    <p className="text-xs font-bold text-[#371D45] break-words">{value || '---'}</p>
  </div>
);

export const SectionSubHeader = ({ title }: { title: string }) => (
  <div className="pt-3 pb-1 border-t border-purple-100/60">
    <p className="text-[10px] font-black text-[#4A1D59] uppercase tracking-widest">{title}</p>
  </div>
);

interface TimelineItemProps {
  user: string;
  time: string;
  children?: React.ReactNode;
  note?: string;
  isContact?: boolean;
}

export const TimelineItem = ({ user, time, children, note, isContact }: TimelineItemProps) => (
  <div className="relative pl-8 pb-8 last:pb-0">
    <div className="absolute left-[3px] top-1.5 w-3 h-3 rounded-full bg-gray-200 border-2 border-white z-10"></div>
    <div className="flex justify-between items-start mb-2">
      <p className="text-[13px] font-black text-[#371D45]">done by <span className="text-[#371D45] underline decoration-purple-200">{user}</span></p>
      <p className="text-[11px] font-bold text-gray-400">{time}</p>
    </div>
    <div className="space-y-3">
      {children}
      {(note || isContact) && (
        <div className={cn(
          "rounded-xl p-3 text-xs font-bold border",
          isContact ? "bg-[#FFFCEF] border-[#FFE7A5]/30 text-amber-900" : "bg-[#FFF8E7] border-[#FFE7A5]/50 text-amber-950"
        )}>
          {isContact ? (
             <span>Contact initiated through <span className="font-black">Call</span></span>
          ) : (
             <div className="flex items-center justify-between">
                <span><span className="font-black">Notes:</span> {note}</span>
                {note.includes('Cost sheet') && <span className="text-purple-600 underline cursor-pointer">view</span>}
             </div>
          )}
        </div>
      )}
    </div>
  </div>
);

export const NoteCard = ({ author, content, time }: { author: string; content: string; time: string }) => (
  <div className="flex flex-col items-end gap-1 ml-16">
    <div className="w-full bg-[#FFF9E7] border border-[#FFE7A5]/40 rounded-2xl p-4 shadow-sm">
      <p className="text-sm font-black text-[#371D45] mb-2">{author}</p>
      <p className="text-[13px] font-bold text-gray-600 leading-relaxed whitespace-pre-line">{content}</p>
      <p className="text-[10px] font-bold text-gray-400 mt-2 text-right">{time}</p>
    </div>
  </div>
);

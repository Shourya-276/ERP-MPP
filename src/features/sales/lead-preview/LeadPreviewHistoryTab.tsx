import React from 'react';
import { cn } from '@/lib/utils';
import { TimelineItem } from './LeadPreviewPrimitives';

interface LeadPreviewHistoryTabProps {
  historyFilter: string;
  onHistoryFilterChange: (filter: string) => void;
}

/** History mini-tab content inside LeadPreviewPanel. */
export const LeadPreviewHistoryTab: React.FC<LeadPreviewHistoryTabProps> = ({
  historyFilter,
  onHistoryFilterChange,
}) => (
  <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
    <div className="flex items-center justify-between bg-white/50 p-2 rounded-2xl border border-gray-100">
      {['All', 'Status', 'Assignment', 'Notes'].map(filter => (
        <button
          key={filter}
          onClick={() => onHistoryFilterChange(filter)}
          className="flex items-center gap-3 px-4 py-2 transition-all group"
        >
          <div className={cn(
            "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
            historyFilter === filter ? "border-[#60337C] bg-[#60337C]" : "border-gray-300 group-hover:border-purple-200"
          )}>
            {historyFilter === filter && <div className="w-2 h-2 rounded-full bg-white"></div>}
          </div>
          <span className={cn(
            "text-sm font-bold transition-all",
            historyFilter === filter ? "text-[#60337C]" : "text-gray-400 group-hover:text-gray-600"
          )}>{filter}</span>
        </button>
      ))}
    </div>

    <div className="space-y-8 relative">
      <div className="absolute left-[95px] top-6 bottom-0 w-[1px] border-l-2 border-dashed border-gray-200"></div>
      <div className="space-y-8">
        <div className="flex gap-10">
          <div className="w-16 shrink-0 pt-1">
            <p className="text-sm font-black text-[#60337C] text-right">Today</p>
          </div>
          <div className="relative flex-1">
            <div className="absolute -left-[14.5px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#FFF6D8] border-2 border-white shadow-sm z-20"></div>
            <div className="space-y-8 pt-1">
              <TimelineItem user="Anjali Pokharkar" time="05:03 pm">
                <div className="space-y-2">
                  <p className="text-[11px] font-bold text-gray-500 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                    Reason updated <span className="font-black text-[#60337C]/60 ml-2">Not Answered → Different Requirements</span>
                  </p>
                  <div className="rounded-xl p-3 text-xs font-bold bg-[#FFF8E7] border border-[#FFE7A5]/50 text-amber-950">
                    <span className="font-black">Notes:</span> booked with competitor
                  </div>
                  <p className="text-[11px] font-bold text-gray-500 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                    Lead Status updated <span className="font-black text-[#60337C]/60 ml-2">Callback → Not Interested</span>
                  </p>
                </div>
              </TimelineItem>
              <TimelineItem user="Anjali Pokharkar" time="05:03 pm" isContact />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

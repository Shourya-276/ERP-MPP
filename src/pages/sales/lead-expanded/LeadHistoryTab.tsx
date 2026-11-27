/**
 * @file LeadHistoryTab.tsx
 * @description Activity history tab view with category filter pills for `LeadExpandedPage`.
 */
import React from 'react';
import { cn } from '@/lib/utils';

interface LeadHistoryTabProps {
  historyFilter: string;
  onFilterChange: (filter: string) => void;
}

const HISTORY_FILTERS = ['All', 'Status', 'Assignment', 'Notes'] as const;

/** Timeline of lead status/assignment/notes events with filter controls. */
export const LeadHistoryTab: React.FC<LeadHistoryTabProps> = ({ historyFilter, onFilterChange }) => (
  <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
    <div className="bg-white rounded-3xl p-6 shadow-xs border border-purple-100/70 space-y-6">
      <h3 className="text-base font-black text-[#371D45] tracking-tight">History</h3>
      <div className="flex items-center gap-6 bg-purple-50/50 p-3 rounded-2xl border border-purple-100">
        {HISTORY_FILTERS.map((filter) => (
          <button
            key={filter}
            onClick={() => onFilterChange(filter)}
            className="flex items-center gap-2.5 px-3 py-1.5 transition-all group cursor-pointer"
          >
            <div
              className={cn(
                'w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all',
                historyFilter === filter ? 'border-[#371D45] bg-[#371D45]' : 'border-gray-300 group-hover:border-purple-200'
              )}
            >
              {historyFilter === filter && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
            </div>
            <span
              className={cn(
                'text-xs font-bold transition-all',
                historyFilter === filter ? 'text-[#371D45]' : 'text-gray-400 group-hover:text-gray-600'
              )}
            >
              {filter}
            </span>
          </button>
        ))}
      </div>

      <div className="space-y-6 relative pl-4">
        <div className="flex gap-8">
          <div className="w-16 shrink-0 pt-1">
            <p className="text-xs font-black text-[#371D45]">Today</p>
          </div>
          <div className="flex-1 space-y-4">
            <div className="bg-[#FFF9E7] border border-[#FFE7A5]/50 rounded-2xl p-4 text-xs font-bold space-y-2">
              <p className="text-[#371D45]">
                Reason updated <span className="font-black text-[#371D45]">Not Answered → Different Requirements</span>
              </p>
              <p className="text-[#371D45]">
                <span className="font-black">Notes:</span> booked with competitor
              </p>
              <p className="text-[#371D45]">
                Lead Status updated <span className="font-black text-[#371D45]">Callback → Not Interested</span>
              </p>
              <p className="text-[10px] text-gray-400 pt-1">Done by Anjali Pokharkar • 05:03 pm</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

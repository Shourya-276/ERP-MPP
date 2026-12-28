import { ChevronRight } from 'lucide-react';
import type { TlDrillDownType } from '../types/tl.types';

interface TlActivityRowProps {
  onOpenDrillDown: (type: TlDrillDownType) => void;
}

const TlActivityRow = ({ onOpenDrillDown }: TlActivityRowProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
      {/* Follow-Ups */}
      <button
        type="button"
        onClick={() => onOpenDrillDown('follow-ups')}
        className="bg-white rounded-2xl p-4 border border-gray-100 shadow-2xs flex items-center justify-between gap-2 text-left hover:border-purple-200 transition-colors"
      >
        <div>
          <p className="text-sm font-bold text-[#1E142D]">Follow-Ups</p>
          <p className="text-2xl font-extrabold text-[#1E142D] mt-1">168</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="space-y-1 text-xs font-semibold text-right">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-red-100 text-red-600 relative">
              Missed (9)
              <span className="w-3.5 h-3.5 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center">
                !
              </span>
            </span>
            <p className="text-sky-600">Today (29)</p>
            <p className="text-emerald-600">Upcoming (34)</p>
          </div>
          <ChevronRight className="w-4 h-4 text-[#60337C] shrink-0" />
        </div>
      </button>

      {/* Site Visits */}
      <button
        type="button"
        onClick={() => onOpenDrillDown('site-visits')}
        className="bg-white rounded-2xl p-4 border border-gray-100 shadow-2xs flex items-center justify-between gap-2 text-left hover:border-purple-200 transition-colors"
      >
        <div>
          <p className="text-sm font-bold text-[#1E142D]">Site Visits</p>
          <p className="text-2xl font-extrabold text-[#1E142D] mt-1">124</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="space-y-1 text-xs font-semibold text-right">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-red-100 text-red-600">
              Missed (9)
              <span className="w-3.5 h-3.5 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center">
                !
              </span>
            </span>
            <p className="text-sky-600">Today (29)</p>
            <p className="text-emerald-600">Upcoming (34)</p>
          </div>
          <ChevronRight className="w-4 h-4 text-[#60337C] shrink-0" />
        </div>
      </button>

      {/* Lead Engagement */}
      <button
        type="button"
        onClick={() => onOpenDrillDown('lead-engagement')}
        className="bg-white rounded-2xl p-4 border border-gray-100 shadow-2xs flex items-center justify-between gap-2 text-left hover:border-purple-200 transition-colors"
      >
        <div>
          <p className="text-sm font-bold text-[#1E142D]">Lead Engagement</p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-extrabold text-[#1E142D]">124</span>
            <span className="text-xs font-medium text-gray-500">Unengaged leads</span>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-[#60337C] shrink-0" />
      </button>
    </div>
  );
};

export default TlActivityRow;

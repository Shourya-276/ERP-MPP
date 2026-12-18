import React from 'react';
import { Phone, ChevronRight } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface FollowUpItemProps {
  label: string;
  sublabel: string;
  count: number;
  bgStyle: React.CSSProperties;
}

const FollowUpItem: React.FC<FollowUpItemProps> = ({ label, sublabel, count, bgStyle }) => (
  <div
    className="rounded-xl p-3 flex items-center justify-between cursor-pointer hover:opacity-90 transition-opacity"
    style={bgStyle}
  >
    <div>
      <p className="text-sm font-medium">{label}</p>
      <p className="text-xs text-muted-foreground">{sublabel}</p>
    </div>
    <div className="flex items-center gap-1">
      <span className="text-lg font-bold">{count}</span>
      <ChevronRight className="w-4 h-4 text-muted-foreground" />
    </div>
  </div>
);

const FollowUpsCard: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-4 border">
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(180deg, #EAF3FF 0%, #D4E7FF 100%)' }}
        >
          <Phone className="w-5 h-5 text-[#2B7FFF]" />
        </div>
        <h3 className="text-base font-bold text-foreground">Follow Ups</h3>
      </div>

      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs text-muted-foreground">Completion Rate</span>
          <span className="text-sm font-bold text-[#2B7FFF]">76%</span>
        </div>
        <div className="h-2 w-full bg-[#E4F0FF] rounded-full overflow-hidden">
          <div className="h-full bg-[#2B7FFF] rounded-full" style={{ width: '76%' }} />
        </div>
      </div>

      {/* Mobile view: 3 horizontal pill boxes matching reference screenshot */}
      <div className="grid grid-cols-3 gap-2 md:hidden">
        <div className="rounded-xl p-2 bg-gradient-to-b from-[#FFF0ED] to-[#FFE5E0] border-t-2 border-[#FF9980] relative flex flex-col justify-between">
          <span className="absolute -top-1.5 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">!</span>
          <span className="text-[11px] font-bold text-red-700">Missed</span>
          <div className="flex items-center justify-between mt-1">
            <span className="text-base font-extrabold text-red-900">2</span>
            <ChevronRight className="w-3.5 h-3.5 text-red-600" />
          </div>
        </div>
        <div className="rounded-xl p-2 bg-gradient-to-b from-[#EEF6FF] to-white border-t border-[#D4E7FF] flex flex-col justify-between">
          <span className="text-[11px] font-bold text-blue-700">Today's</span>
          <div className="flex items-center justify-between mt-1">
            <span className="text-base font-extrabold text-blue-900">18</span>
            <ChevronRight className="w-3.5 h-3.5 text-blue-600" />
          </div>
        </div>
        <div className="rounded-xl p-2 bg-gradient-to-b from-[#F0FDF4] to-white border-t border-[#BBF7D0] flex flex-col justify-between">
          <span className="text-[11px] font-bold text-emerald-700">Upcoming</span>
          <div className="flex items-center justify-between mt-1">
            <span className="text-base font-extrabold text-emerald-900">14</span>
            <ChevronRight className="w-3.5 h-3.5 text-emerald-600" />
          </div>
        </div>
      </div>

      {/* Desktop view: vertical list */}
      <div className="hidden md:block space-y-3">
        <FollowUpItem
          label="Missed Follow-Ups"
          sublabel="Avg. delay 2.3 days"
          count={14}
          bgStyle={{
            background: 'linear-gradient(180deg, #FFF0ED 0%, #FFE5E0 100%)',
            borderTop: '2px solid #FF9980',
          }}
        />
        <FollowUpItem
          label="Today's Schedule"
          sublabel="8 urgent + 13 scheduled"
          count={21}
          bgStyle={{
            background: 'linear-gradient(180deg, #EEF6FF 0%, #FFFFFF 100%)',
            borderTop: '1px solid #D4E7FF',
          }}
        />
        <FollowUpItem
          label="Upcoming"
          sublabel="Next 3 days"
          count={14}
          bgStyle={{
            background: 'linear-gradient(180deg, #F0FDF4 0%, #FFFFFF 100%)',
            borderTop: '1px solid #BBF7D0',
          }}
        />
      </div>
    </div>
  );
};

export default FollowUpsCard;

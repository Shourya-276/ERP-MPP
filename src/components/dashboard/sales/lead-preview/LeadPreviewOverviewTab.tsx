import React from 'react';
import { User, MessageCircle, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { LeadPreviewAccordionCards } from './LeadPreviewAccordionCards';

interface LeadPreviewOverviewTabProps {
  visibleSections: Set<string>;
  openSections: Record<string, boolean>;
  onToggleSection: (key: string) => void;
  onChangeStatusClick: () => void;
  onNavigateToSection: (sectionPath: string) => void;
}

/** Overview mini-tab content inside LeadPreviewPanel. */
export const LeadPreviewOverviewTab: React.FC<LeadPreviewOverviewTabProps> = ({
  visibleSections,
  openSections,
  onToggleSection,
  onChangeStatusClick,
  onNavigateToSection,
}) => (
  <div className="space-y-5">
    {/* Lead Status */}
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-black text-[#60337C] tracking-tight">Lead Status</h3>
        <Button
          onClick={onChangeStatusClick}
          size="sm"
          className="bg-[#60337C] hover:bg-[#60337C] text-white rounded-xl font-black text-[10px] uppercase tracking-wider px-3.5 h-8 cursor-pointer"
        >
          Change Status
        </Button>
      </div>
      <div className="bg-[#FFF8E7] border border-[#FFE7A5] rounded-2xl p-4 space-y-2">
        <div className="flex items-center gap-2.5 text-amber-900">
          <User className="w-4 h-4 text-amber-700" />
          <span className="text-xs font-black">Not Interested - Unmatched Budget</span>
        </div>
        <div className="flex items-center gap-2.5 text-amber-900/70 pl-6">
          <MessageCircle className="w-3.5 h-3.5 text-amber-600" />
          <span className="text-[11px] font-bold italic">Not interested</span>
        </div>
      </div>
    </div>

    {/* Tags */}
    <div className="space-y-2.5">
      <p className="text-sm font-black text-[#60337C] tracking-tight">Tags</p>
      <div className="flex flex-wrap gap-2">
        {['Hot', 'Warm', 'Cold', 'Lost', 'Ready To Visit'].map(tag => (
          <button
            key={tag}
            className={cn(
              "px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-wider transition-all border flex items-center gap-1.5 cursor-pointer",
              tag === 'Lost'
                ? "bg-[#FFF6D8] border-[#FFE7A5] text-[#60337C] shadow-xs"
                : "bg-white border-gray-100 text-gray-400 hover:border-purple-200"
            )}
          >
            <Tag className="w-3 h-3" />
            {tag}
          </button>
        ))}
      </div>
    </div>

    {/* Assigned To */}
    <div className="space-y-2.5">
      <p className="text-sm font-black text-[#60337C] tracking-tight">Assigned To</p>
      <div className="bg-[#FBF5FF] rounded-2xl p-3.5 flex items-center gap-3.5 border border-purple-100/70">
        <Avatar className="w-11 h-11 border-2 border-white shadow-xs">
          <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjana" />
          <AvatarFallback className="bg-purple-100 text-purple-900 font-bold text-xs">SM</AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-black text-[#60337C]">Sanjana Maurya</p>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Sales Executive</p>
        </div>
      </div>
    </div>

    <LeadPreviewAccordionCards
      visibleSections={visibleSections}
      openSections={openSections}
      onToggleSection={onToggleSection}
      onNavigateToSection={onNavigateToSection}
    />
  </div>
);

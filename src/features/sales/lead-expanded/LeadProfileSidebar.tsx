/**
 * @file LeadProfileSidebar.tsx
 * @description Left sidebar cards showing lead profile summary, status, tags, assignee, and last activity.
 */
import React from 'react';
import { Phone, MapPin, FileText, User, MessageCircle, Tag } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { type LeadExpandedSummary } from './leadExpandedConfig';

interface LeadProfileSidebarProps {
  lead: LeadExpandedSummary;
  onOpenWhatsApp: () => void;
  onOpenNotes: () => void;
  onChangeStatus: () => void;
}

const LEAD_TAGS = ['Hot', 'Warm', 'Cold', 'Lost', 'Ready To Visit'] as const;

/** Left column sidebar containing profile, current status, tags, assignment, and activity metadata. */
export const LeadProfileSidebar: React.FC<LeadProfileSidebarProps> = ({
  lead,
  onOpenWhatsApp,
  onOpenNotes,
  onChangeStatus,
}) => (
  <aside className="w-full lg:w-[320px] shrink-0 space-y-4">
    {/* Profile Card */}
    <div className="bg-white rounded-2xl p-5 shadow-xs border border-purple-100/70 space-y-4 text-center relative overflow-hidden">
      <div className="flex flex-col items-center gap-2">
        <Avatar className="w-20 h-20 border-4 border-[#FBF2FF] shadow-sm">
          <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${lead.name}`} />
          <AvatarFallback className="bg-purple-100 text-purple-900 font-black text-xl">{lead.name[0]}</AvatarFallback>
        </Avatar>
        <h2 className="text-lg font-black text-[#60337C]">{lead.name}</h2>
        <p className="text-xs font-bold text-gray-500">{lead.email}</p>
      </div>

      <div className="space-y-2 text-left pt-2 border-t border-purple-50 text-xs font-bold text-gray-600">
        <div className="flex items-center gap-2.5">
          <Phone className="w-3.5 h-3.5 text-purple-400 shrink-0" />
          <span>{lead.phone}</span>
        </div>
        <div className="flex items-center gap-2.5">
          <Phone className="w-3.5 h-3.5 text-gray-300 shrink-0" />
          <span className="text-gray-400">---</span>
        </div>
        <div className="flex items-center gap-2.5">
          <MapPin className="w-3.5 h-3.5 text-purple-400 shrink-0" />
          <span>{lead.location}</span>
        </div>
      </div>

      <div className="pt-2">
        <span className="inline-block bg-[#FBF5FF] border border-purple-100 text-[#60337C] font-black text-[10px] px-3 py-1.5 rounded-full uppercase tracking-wider">
          {lead.specs}
        </span>
      </div>

      {/* Quick action buttons at bottom of profile card */}
      <div className="grid grid-cols-3 lg:grid-cols-2 gap-2 pt-3 border-t border-purple-50">
        <button
          onClick={onOpenWhatsApp}
          className="flex flex-col items-center justify-center p-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors cursor-pointer"
        >
          <FaWhatsapp className="w-4 h-4 mb-1 text-emerald-600" />
          <span className="text-[10px] font-black">WhatsApp</span>
        </button>
        <button className="flex lg:hidden flex-col items-center justify-center p-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors cursor-pointer">
          <Phone className="w-4 h-4 mb-1 text-blue-600" />
          <span className="text-[10px] font-black">Call</span>
        </button>
        <button
          onClick={onOpenNotes}
          className="flex flex-col items-center justify-center p-2 rounded-xl bg-purple-50 text-purple-700 hover:bg-purple-100 transition-colors cursor-pointer"
        >
          <FileText className="w-4 h-4 mb-1 text-purple-600" />
          <span className="text-[10px] font-black">Notes</span>
        </button>
      </div>
    </div>

    {/* Lead Status Card */}
    <div className="bg-white rounded-2xl p-4 shadow-xs border border-purple-100/70 space-y-2.5">
      <h3 className="text-xs font-black text-[#60337C] tracking-tight">Lead Status</h3>
      <div className="bg-[#FFF8E7] border border-[#FFE7A5] rounded-xl p-3.5 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-amber-900">
            <User className="w-3.5 h-3.5" />
            <span className="text-xs font-black">Not Interested - Unmatched Budget</span>
          </div>
          <Button
            size="sm"
            className="h-6 bg-[#60337C] hover:bg-[#60337C] text-white font-black text-[9px] uppercase tracking-wider px-2.5 rounded-md"
            onClick={onChangeStatus}
          >
            Change
          </Button>
        </div>
        <div className="flex items-center gap-2 text-amber-900/70 pl-5">
          <MessageCircle className="w-3 h-3 text-amber-600" />
          <span className="text-[10px] font-bold italic">Not interested</span>
        </div>
      </div>
    </div>

    {/* Tags Card */}
    <div className="bg-white rounded-2xl p-4 shadow-xs border border-purple-100/70 space-y-2.5">
      <h3 className="text-xs font-black text-[#60337C] tracking-tight">Tags</h3>
      <div className="flex flex-wrap gap-1.5">
        {LEAD_TAGS.map((t) => (
          <span
            key={t}
            className={cn(
              'px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider border flex items-center gap-1',
              t === 'Lost' ? 'bg-[#FFF6D8] border-[#FFE7A5] text-[#60337C]' : 'bg-white border-gray-100 text-gray-400'
            )}
          >
            <Tag className="w-3 h-3" />
            {t}
          </span>
        ))}
      </div>
    </div>

    {/* Assigned To Card */}
    <div className="bg-white rounded-2xl p-4 shadow-xs border border-purple-100/70 space-y-2">
      <p className="text-[10px] font-black text-[#60337C]/60 uppercase tracking-widest">ASSIGNED TO</p>
      <div className="flex items-center gap-3">
        <Avatar className="w-10 h-10 border border-purple-100">
          <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjana" />
          <AvatarFallback>SM</AvatarFallback>
        </Avatar>
        <div>
          <p className="text-xs font-black text-[#60337C]">{lead.assignedTo}</p>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{lead.assignedRole}</p>
        </div>
      </div>
    </div>

    {/* Last Activity Card */}
    <div className="bg-white rounded-2xl p-4 shadow-xs border border-purple-100/70 space-y-3">
      <h3 className="text-xs font-black text-[#60337C] tracking-tight">Last Activity</h3>
      <div className="space-y-2 text-xs font-bold">
        <div>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">CREATED</p>
          <p className="text-gray-700">{lead.created}</p>
        </div>
        <div>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">MODIFIED BY</p>
          <p className="text-purple-900 font-bold">{lead.modifiedBy}</p>
          <p className="text-[10px] text-gray-400">{lead.modifiedTime}</p>
        </div>
      </div>
    </div>
  </aside>
);

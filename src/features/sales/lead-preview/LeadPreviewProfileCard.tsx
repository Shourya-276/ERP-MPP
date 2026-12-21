import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { type PreviewLead } from './leadPreviewConfig';

interface LeadPreviewProfileCardProps {
  lead: PreviewLead;
}

/** Top profile summary card inside LeadPreviewPanel. */
export const LeadPreviewProfileCard: React.FC<LeadPreviewProfileCardProps> = ({ lead }) => (
  <div className="bg-white rounded-[28px] p-6 shadow-xs border border-purple-100/60 flex flex-col md:flex-row gap-6 relative overflow-hidden shrink-0">
    <div className="absolute top-0 right-0 w-32 h-32 bg-[#FBF2FF] rounded-full -mr-16 -mt-16 opacity-50"></div>
    <div className="flex flex-col items-center gap-3 relative z-10">
      <Avatar className="w-20 h-20 border-4 border-[#FBF2FF] shadow-md">
        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${lead.name}`} />
        <AvatarFallback className="bg-purple-100 text-purple-900 font-black">{lead.name ? lead.name[0] : 'L'}</AvatarFallback>
      </Avatar>
      <h3 className="text-lg font-black text-[#60337C] text-center">{lead.name || 'Sunny Jaiswal'}</h3>
    </div>
    <div className="flex-1 space-y-3.5 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2.5 gap-x-4">
        <div className="flex items-center gap-2.5 text-gray-600">
          <Phone className="w-3.5 h-3.5 text-purple-500 shrink-0" />
          <span className="text-xs font-bold">{lead.phone || '+91 1234123456'}</span>
        </div>
        <div className="flex items-center gap-2.5 text-gray-600">
          <Mail className="w-3.5 h-3.5 text-purple-500 shrink-0" />
          <span className="text-xs font-bold">{lead.email || 'abcabc@gmail.com'}</span>
        </div>
        <div className="flex items-center gap-2.5 text-gray-600 md:col-span-2">
          <MapPin className="w-3.5 h-3.5 text-purple-500 shrink-0" />
          <span className="text-xs font-bold">{lead.location || 'Vikhroli East, Central Mumbai, India'}</span>
        </div>
      </div>
      <div className="pt-2 border-t border-purple-50/80 flex flex-wrap gap-2">
        <Badge variant="outline" className="bg-[#FBF2FF] text-[#60337C] border-purple-100 px-3.5 py-1 rounded-full font-black text-[10px] uppercase tracking-wider">
          Buy • Residential • Flat • 1 BHK • ~ INR 87.78 Lacs
        </Badge>
      </div>
    </div>
  </div>
);

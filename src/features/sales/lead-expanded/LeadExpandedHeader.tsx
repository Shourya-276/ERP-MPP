/**
 * @file LeadExpandedHeader.tsx
 * @description Sticky top action bar and secondary mini-tabs navigation for `LeadExpandedPage`.
 */
import React from 'react';
import { ArrowLeft, Edit2, FileText, Clock, Phone, Minimize2 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { cn } from '@/lib/utils';

interface LeadExpandedHeaderProps {
  activeTab: string;
  onBack: () => void;
  onEditLead: () => void;
  onSelectTab: (tab: string) => void;
  onOpenNotes: () => void;
  onOpenHistory: () => void;
  onOpenWhatsApp: () => void;
  onMinimize: () => void;
}

const MINI_TABS = ['Overview', 'Status', 'History', 'Notes'] as const;

/** Top navigation header and Overview/Status/History/Notes tab bar. */
export const LeadExpandedHeader: React.FC<LeadExpandedHeaderProps> = ({
  activeTab,
  onBack,
  onEditLead,
  onSelectTab,
  onOpenNotes,
  onOpenHistory,
  onOpenWhatsApp,
  onMinimize,
}) => {
  const actions = [
    { icon: Edit2, title: 'Edit Lead', color: 'text-blue-500 hover:bg-blue-50', onClick: onEditLead },
    { icon: FileText, title: 'Note', color: 'text-amber-500 hover:bg-amber-50', onClick: onOpenNotes },
    { icon: Clock, title: 'History', color: 'text-slate-500 hover:bg-slate-50', onClick: onOpenHistory },
    { icon: FaWhatsapp, title: 'WhatsApp', color: 'text-emerald-600 hover:bg-emerald-50', onClick: onOpenWhatsApp },
    { icon: Phone, title: 'Call', color: 'text-blue-600 hover:bg-blue-50', onClick: () => { } },
    { icon: Minimize2, title: 'Close Full Screen', color: 'text-purple-600 hover:bg-purple-50', onClick: onMinimize },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b border-purple-100 shadow-xs px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-[#60337C] hover:text-purple-900 font-black text-lg transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
            Lead Preview
          </button>
        </div>

        {/* Top Right Action Icons */}
        <div className="flex items-center gap-2">
          {actions.map((action, index) => (
            <button
              key={index}
              onClick={action.onClick}
              title={action.title}
              className={cn(
                'p-2 rounded-xl transition-all cursor-pointer active:scale-95',
                action.color,
                action.title === 'Call' && 'lg:hidden'
              )}
            >
              <action.icon className="w-4 h-4" />
            </button>
          ))}
        </div>
      </header>

      {/* Secondary Mini-Tabs Bar under Top Header */}
      <div className="bg-white border-b border-purple-100 px-8 py-0 flex items-center gap-8">
        {MINI_TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => onSelectTab(tab)}
            className={cn(
              'py-3 text-xs font-black transition-all relative cursor-pointer',
              activeTab === tab ? 'text-[#60337C]' : 'text-gray-400 hover:text-gray-600'
            )}
          >
            {tab}
            {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#60337C] rounded-full" />}
          </button>
        ))}
      </div>
    </>
  );
};

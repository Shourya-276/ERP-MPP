import React from 'react';
import { NoteCard } from './LeadPreviewPrimitives';

/** Notes mini-tab content inside LeadPreviewPanel. */
export const LeadPreviewNotesTab: React.FC = () => (
  <div className="space-y-10 animate-in slide-in-from-right-4 duration-300 pb-20">
    <div className="space-y-8">
      <div className="flex gap-6">
        <p className="text-sm font-black text-[#60337C] w-24 pt-4">16-12-2024</p>
        <div className="flex-1">
          <NoteCard author="Sanjana Maurya" content="Not interested" time="01:24 PM" />
        </div>
      </div>
    </div>
  </div>
);

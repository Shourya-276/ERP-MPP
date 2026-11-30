import React from 'react';

/** Last Activity summary section at the bottom of the Overview tab in LeadPreviewPanel. */
export const PreviewLastActivityCard: React.FC = () => (
  <div className="pt-4 border-t border-gray-200 space-y-2">
    <p className="text-xs font-black text-[#371D45] tracking-tight">Last Activity</p>
    <div className="grid grid-cols-2 gap-4 text-xs font-bold text-gray-500">
      <div>
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Created</p>
        <p className="text-gray-700">Thu 12/2024, 01:40 PM</p>
      </div>
      <div>
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Modified by</p>
        <p className="text-purple-900 font-bold">Nitesh G Dige</p>
        <p className="text-[11px] text-gray-400">15/10/2025 03:47 PM</p>
      </div>
    </div>
  </div>
);

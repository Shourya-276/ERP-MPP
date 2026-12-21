import React from 'react';
import { X, ArrowLeft } from 'lucide-react';
import {
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

interface CostSheetHeaderProps {
  isGenerated: boolean;
  onBackToEdit: () => void;
  onClose: () => void;
}

/** Shared purple header for both the Cost Sheet editor and report views. */
export const CostSheetHeader: React.FC<CostSheetHeaderProps> = ({
  isGenerated,
  onBackToEdit,
  onClose,
}) => (
  <DialogHeader className="bg-[#412B63] px-8 py-5 flex flex-row items-center justify-between space-y-0 shrink-0 relative">
    <div className="flex items-center gap-4">
      <div className="bg-white rounded-2xl px-4 py-2 flex items-center justify-center gap-2 shadow-sm">
        <svg className="w-8 h-8 text-[#1E75BB]" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 20C8 13.3726 13.3726 8 20 8C26.6274 8 32 13.3726 32 20C32 26.6274 26.6274 32 20 32C13.3726 32 8 26.6274 8 20Z" stroke="#1E75BB" strokeWidth="2.5" strokeDasharray="3 3"/>
          <path d="M12 22C14.5 18.5 18 16.5 21.5 17.5C25 18.5 26.5 22.5 25 25.5C23.5 28.5 19 29.5 15.5 28.5" stroke="#1D9825" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M28 18C25.5 15.5 22.5 14.5 19.5 15.5" stroke="#2B7FFF" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
        <div className="flex flex-col text-[#0f2a4a] leading-none">
          <span className="text-xs font-black tracking-tighter">SWASTIK</span>
          <span className="text-[8px] font-black text-slate-400 tracking-widest uppercase">Group</span>
          <span className="text-[5px] font-bold text-slate-300">A legacy of trust</span>
        </div>
      </div>
    </div>

    <DialogTitle className="absolute left-1/2 -translate-x-1/2 text-2xl font-black text-white tracking-[0.25em] uppercase">
      Cost Sheet
    </DialogTitle>

    <div className="flex items-center gap-2">
      {isGenerated && (
        <button
          onClick={onBackToEdit}
          className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-all flex items-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Edit
        </button>
      )}
      <button
        onClick={onClose}
        className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center text-white"
      >
        <X className="w-5 h-5" />
      </button>
    </div>
    <DialogDescription className="sr-only">Generate and print client cost sheets</DialogDescription>
  </DialogHeader>
);

import React from 'react';
import { X, Plus, Tag, Calendar } from 'lucide-react';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';

interface CostSheetHistorySheetProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  clientName: string;
  projectName: string;
  unitNumber: string;
  configuration: string;
  floor: string;
  onCreateNewVersion: () => void;
}

/** Sliding Cost Sheet History sidebar (View 3). */
export const CostSheetHistorySheet: React.FC<CostSheetHistorySheetProps> = ({
  isOpen,
  onOpenChange,
  clientName,
  projectName,
  unitNumber,
  configuration,
  floor,
  onCreateNewVersion,
}) => (
  <Sheet open={isOpen} onOpenChange={onOpenChange}>
    <SheetContent className="sm:max-w-[450px] w-full p-0 border-none bg-white overflow-hidden flex flex-col h-full shadow-2xl animate-in slide-in-from-right-5 duration-300">
      {/* Sidebar Header */}
      <div className="bg-[#412B63] px-6 py-5 flex items-center justify-between text-white shrink-0 relative">
        <span className="text-base font-black uppercase tracking-wider">Cost Sheet History</span>
        <button
          onClick={() => onOpenChange(false)}
          className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Subheader info card */}
      <div className="bg-[#FAF3FB] px-6 py-4 border-b border-[#E9DDF4] shrink-0">
        <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Cost Sheet For</p>
        <p className="text-base font-black text-[#60337C] mt-0.5">{clientName}</p>
        <p className="text-[11px] font-semibold text-gray-400 mt-0.5">
          {projectName} · Unit {unitNumber} · {configuration} · {floor} Floor
        </p>
      </div>

      {/* History Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar bg-white">
        {/* Version 1 (Approved) */}
        <div className="border border-gray-100 rounded-2xl p-4 space-y-3 relative hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between">
            <span className="text-sm font-black text-[#60337C]">Cost Sheet - v.1</span>
            <span className="bg-emerald-50 border border-emerald-100 text-emerald-600 px-3 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider">
              Approved
            </span>
          </div>
          <div className="space-y-1.5 text-xs text-gray-500 font-semibold">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-gray-400" />
              <span>28-12-2025</span>
            </div>
            <div className="flex items-center gap-2">
              <Tag className="w-3.5 h-3.5 text-gray-400" />
              <span>Discount: <span className="font-bold text-gray-700">0%</span></span>
            </div>
            <p className="text-[11px] font-medium text-gray-400">
              Sale Value: <span className="font-bold text-gray-700">₹ 1,39,90,000</span>
            </p>
            <p className="text-[11px] font-bold text-purple-400/90 italic mt-1">
              Offer Applied: Monsoon Offer
            </p>
          </div>
        </div>

        {/* Version 2 (Approved) */}
        <div className="border border-gray-100 rounded-2xl p-4 space-y-3 relative hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between">
            <span className="text-sm font-black text-[#60337C]">Cost Sheet - v.2</span>
            <span className="bg-emerald-50 border border-emerald-100 text-emerald-600 px-3 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider">
              Approved
            </span>
          </div>
          <div className="space-y-1.5 text-xs text-gray-500 font-semibold">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-gray-400" />
              <span>05-01-2026</span>
            </div>
            <div className="flex items-center gap-2">
              <Tag className="w-3.5 h-3.5 text-gray-400" />
              <span>Discount: <span className="font-bold text-gray-700">2% (₹ 2,69,000)</span></span>
            </div>
            <p className="text-[11px] font-medium text-gray-400">
              Sale Value: <span className="font-bold text-gray-700">₹ 1,37,21,000</span>
            </p>
            <p className="text-[11px] font-bold text-purple-400/90 italic mt-1">
              Offer Applied: Monsoon Offer
            </p>
          </div>
        </div>

        {/* Version 3 (Pending - Highlighted) */}
        <div className="border-l-4 border-[#5C3471] bg-[#FAF3FB] border-t border-r border-b border-purple-100/60 rounded-r-2xl p-4 space-y-3 relative shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-sm font-black text-[#60337C]">Cost Sheet v.3 — Current</span>
            <span className="bg-[#FFF6D8] border border-[#FFE7A5] text-[#C45E12] px-3 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider">
              Pending
            </span>
          </div>
          <div className="space-y-1.5 text-xs text-gray-500 font-semibold">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-gray-400" />
              <span>12-01-2026</span>
            </div>
            <div className="flex items-center gap-2">
              <Tag className="w-3.5 h-3.5 text-gray-400" />
              <span>Discount: <span className="font-bold text-gray-700">3.5% (₹ 4,70,750)</span></span>
            </div>
            <p className="text-[11px] font-medium text-gray-400">
              Sale Value: <span className="font-bold text-gray-700">₹ 1,34,50,000</span>
            </p>
            <p className="text-[11px] font-bold text-purple-400/90 italic mt-1">
              Offer Applied: Monsoon Offer
            </p>
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="p-4 border-t border-gray-100 bg-[#FAF9FC] shrink-0">
        <Button
          onClick={onCreateNewVersion}
          className="w-full h-12 rounded-xl bg-[#5C3471] hover:bg-[#4A295C] text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all duration-150 active:scale-98"
        >
          <Plus className="w-4 h-4" /> Create New Version
        </Button>
      </div>
    </SheetContent>
  </Sheet>
);

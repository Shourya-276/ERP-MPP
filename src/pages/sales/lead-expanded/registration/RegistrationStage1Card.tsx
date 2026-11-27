import React from 'react';
import { ChevronUp, ChevronDown, CheckCircle2, Upload, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { STAGE1_CHECKLIST } from './registrationConfig';
import { LockedStageView } from './RegistrationShared';

interface RegistrationStage1CardProps {
  isOpen: boolean;
  isLocked: boolean;
  isCompleted: boolean;
  onToggle: () => void;
  onCompletedChange: (completed: boolean) => void;
  onRequestLock: () => void;
}

/** Accordion card for Stage 1 — Document Collection. */
export const RegistrationStage1Card: React.FC<RegistrationStage1CardProps> = ({
  isOpen,
  isLocked,
  isCompleted,
  onToggle,
  onCompletedChange,
  onRequestLock,
}) => (
  <div className="bg-white border border-gray-100 rounded-2xl shadow-xs overflow-hidden transition-all hover:border-purple-200">
    <button
      type="button"
      onClick={onToggle}
      className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-[#371D45] select-none cursor-pointer hover:bg-purple-50/20 transition-colors"
    >
      <div className="flex items-center gap-3">
        <span className="text-sm font-black text-[#371D45]">Stage 1 — Document Collection</span>
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border bg-amber-100 text-amber-800 border-amber-200">
          In Progress
        </span>
      </div>
      <div className="text-purple-400">
        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </div>
    </button>

    {isOpen && (
      <div className="px-5 pb-5 pt-1 border-t border-gray-50 space-y-4 animate-in fade-in duration-150">
        {isLocked ? (
          <LockedStageView />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {/* Checklist */}
              <div className="space-y-2.5">
                {STAGE1_CHECKLIST.map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs font-bold">
                    {item.checked ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    ) : (
                      <span className="w-4 h-4 rounded-full border border-gray-300 flex-shrink-0" />
                    )}
                    <span className={item.checked ? 'text-[#371D45]' : 'text-gray-500'}>{item.label}</span>
                  </div>
                ))}
              </div>
              {/* Upload Supporting Documents Card */}
              <div className="space-y-2 flex flex-col">
                <p className="text-xs font-black text-[#371D45]">Upload Supporting Documents</p>
                <div className="flex-1 border border-dashed border-gray-200 rounded-2xl bg-[#F9FAFB] p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-purple-50/20 transition-colors">
                  <Upload className="w-6 h-6 text-gray-400 mb-2" />
                  <p className="text-[10px] font-bold text-gray-400 mb-3">PDF, JPG, PNG accepted</p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8 text-xs font-bold border-gray-200 text-gray-700 bg-white hover:bg-gray-50 rounded-xl px-4 flex items-center gap-1.5"
                  >
                    <Upload className="w-3.5 h-3.5" /> Upload Files
                  </Button>
                </div>
              </div>
            </div>
            {/* Remarks */}
            <div className="space-y-1">
              <label className="text-xs font-black text-[#371D45]">Remarks</label>
              <textarea
                rows={3}
                className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-bold text-[#371D45] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200 resize-none"
                placeholder="Enter stage remarks..."
              />
            </div>
            {/* Controls */}
            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isCompleted}
                  onChange={(e) => onCompletedChange(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 accent-[#4A1D59] cursor-pointer"
                />
                <span className="text-xs font-bold text-[#4A1D59]">Mark Stage Complete</span>
              </label>
              <Button
                size="sm"
                disabled={!isCompleted}
                onClick={onRequestLock}
                className={cn(
                  'h-9 text-xs font-bold text-white rounded-xl px-5 flex items-center gap-2 transition-all',
                  isCompleted ? 'bg-[#4A1D59] hover:bg-[#371D45]' : 'bg-[#4A1D59]/40 cursor-not-allowed'
                )}
              >
                <Lock className="w-3.5 h-3.5" /> Lock Stage
              </Button>
            </div>
          </>
        )}
      </div>
    )}
  </div>
);

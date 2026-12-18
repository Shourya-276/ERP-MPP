import React from 'react';
import { ChevronUp, ChevronDown, CheckCircle2, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { FieldGroup } from '@/features/sales/lead-expanded/LeadExpandedPrimitives';
import { STAGE2_LEFT_CHECKLIST, STAGE2_RIGHT_CHECKLIST } from './registrationConfig';
import { LockedStageView } from './RegistrationShared';

interface RegistrationStage2CardProps {
  isOpen: boolean;
  isLocked: boolean;
  isCompleted: boolean;
  readingMode: 'Physical' | 'Online Meeting' | 'Video Call';
  onToggle: () => void;
  onReadingModeChange: (mode: 'Physical' | 'Online Meeting' | 'Video Call') => void;
  onCompletedChange: (completed: boolean) => void;
  onRequestLock: () => void;
}

/** Accordion card for Stage 2 — Document Reading. */
export const RegistrationStage2Card: React.FC<RegistrationStage2CardProps> = ({
  isOpen,
  isLocked,
  isCompleted,
  readingMode,
  onToggle,
  onReadingModeChange,
  onCompletedChange,
  onRequestLock,
}) => (
  <div className="bg-white border border-gray-100 rounded-2xl shadow-xs overflow-hidden transition-all hover:border-purple-200">
    <button
      type="button"
      onClick={onToggle}
      className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-[#60337C] select-none cursor-pointer hover:bg-purple-50/20 transition-colors"
    >
      <div className="flex items-center gap-3">
        <span className="text-sm font-black text-[#60337C]">Stage 2 — Document Reading</span>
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <FieldGroup label="Reading Scheduled Date" value="18-Oct-2024" />
              <FieldGroup label="Reading Conducted By" value="Priya Nair" />
              <FieldGroup label="Reading Completion Date" value="—" />
            </div>

            {/* Mode Selection */}
            <div className="space-y-1.5 border-t border-gray-50 pt-3">
              <label className="text-xs font-black text-[#60337C]">Mode</label>
              <div className="flex items-center gap-5">
                {(['Physical', 'Online Meeting', 'Video Call'] as const).map((m) => (
                  <label key={m} className="flex items-center gap-2 cursor-pointer text-xs font-bold text-[#60337C]">
                    <input
                      type="radio"
                      name="readingMode"
                      checked={readingMode === m}
                      onChange={() => onReadingModeChange(m)}
                      className="accent-[#60337C] cursor-pointer"
                    />
                    <span>{m}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Checklist Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-gray-50">
              <div className="space-y-2.5">
                {STAGE2_LEFT_CHECKLIST.map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs font-bold">
                    {item.checked ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    ) : (
                      <span className="w-4 h-4 rounded-full border border-gray-300 flex-shrink-0" />
                    )}
                    <span className={item.checked ? 'text-[#60337C]' : 'text-gray-500'}>{item.label}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-2.5">
                {STAGE2_RIGHT_CHECKLIST.map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs font-bold">
                    {item.checked ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    ) : (
                      <span className="w-4 h-4 rounded-full border border-gray-300 flex-shrink-0" />
                    )}
                    <span className={item.checked ? 'text-[#60337C]' : 'text-gray-500'}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Remarks */}
            <div className="space-y-1 pt-2">
              <label className="text-xs font-black text-[#60337C]">Remarks</label>
              <textarea
                rows={3}
                className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-bold text-[#60337C] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200 resize-none"
                placeholder="Enter reading remarks..."
              />
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isCompleted}
                  onChange={(e) => onCompletedChange(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 accent-[#60337C] cursor-pointer"
                />
                <span className="text-xs font-bold text-[#60337C]">Mark Stage Complete</span>
              </label>
              <Button
                size="sm"
                disabled={!isCompleted}
                onClick={onRequestLock}
                className={cn(
                  'h-9 text-xs font-bold text-white rounded-xl px-5 flex items-center gap-2 transition-all',
                  isCompleted ? 'bg-[#60337C] hover:bg-[#60337C]' : 'bg-[#60337C]/40 cursor-not-allowed'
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

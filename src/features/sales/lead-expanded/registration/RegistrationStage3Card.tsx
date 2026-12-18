import React from 'react';
import { ChevronUp, ChevronDown, Upload, AlertCircle, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { FieldGroup } from '@/features/sales/lead-expanded/LeadExpandedPrimitives';
import { LockedStageView } from './RegistrationShared';

interface RegistrationStage3CardProps {
  isOpen: boolean;
  isLocked: boolean;
  isCompleted: boolean;
  customerSigningMode: 'Physical' | 'Digital';
  onToggle: () => void;
  onCustomerSigningModeChange: (mode: 'Physical' | 'Digital') => void;
  onCompletedChange: (completed: boolean) => void;
  onRequestLock: () => void;
}

/** Accordion card for Stage 3 — Document Signing. */
export const RegistrationStage3Card: React.FC<RegistrationStage3CardProps> = ({
  isOpen,
  isLocked,
  isCompleted,
  customerSigningMode,
  onToggle,
  onCustomerSigningModeChange,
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
        <span className="text-sm font-black text-[#60337C]">Stage 3 — Document Signing</span>
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border bg-slate-100 text-slate-700 border-slate-200">
          Pending
        </span>
      </div>
      <div className="text-purple-400">
        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </div>
    </button>

    {isOpen && (
      <div className="px-5 pb-5 pt-2 border-t border-gray-50 space-y-4 animate-in fade-in duration-150">
        {isLocked ? (
          <LockedStageView />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {/* Customer Signing Card */}
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-xs space-y-3">
                <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                  <h4 className="text-xs font-black text-[#60337C]">Customer Signing</h4>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600">
                    Pending
                  </span>
                </div>
                <FieldGroup label="Signing Date" value="—" />
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-[#60337C]/60 uppercase tracking-widest">Signing Mode</label>
                  <div className="flex items-center gap-4">
                    {(['Physical', 'Digital'] as const).map((sm) => (
                      <label key={sm} className="flex items-center gap-1.5 cursor-pointer text-xs font-bold text-[#60337C]">
                        <input
                          type="radio"
                          name="customerSigningMode"
                          checked={customerSigningMode === sm}
                          onChange={() => onCustomerSigningModeChange(sm)}
                          className="accent-[#60337C] cursor-pointer"
                        />
                        <span>{sm}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-[#60337C]/60 uppercase tracking-widest">
                    Upload Signed Agreement
                  </label>
                  <div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 text-xs font-bold border-gray-200 text-gray-700 bg-white hover:bg-gray-50 rounded-xl px-3 flex items-center gap-1.5"
                    >
                      <Upload className="w-3.5 h-3.5" /> Upload Files
                    </Button>
                  </div>
                </div>
                <textarea
                  rows={3}
                  className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-[#60337C] placeholder:text-gray-400 resize-none"
                  placeholder="Customer signing remarks..."
                />
              </div>

              {/* Developer Signing Card */}
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-xs space-y-3">
                <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                  <h4 className="text-xs font-black text-[#60337C]">Developer Signing</h4>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600">
                    Pending
                  </span>
                </div>
                <FieldGroup label="Developer Sign Date" value="—" />
                <FieldGroup label="Authorized Signatory" value="—" />
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-[#60337C]/60 uppercase tracking-widest">
                    Upload Executed Agreement
                  </label>
                  <div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 text-xs font-bold border-gray-200 text-gray-700 bg-white hover:bg-gray-50 rounded-xl px-3 flex items-center gap-1.5"
                    >
                      <Upload className="w-3.5 h-3.5" /> Upload Files
                    </Button>
                  </div>
                </div>
                <textarea
                  rows={3}
                  className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-[#60337C] placeholder:text-gray-400 resize-none"
                  placeholder="Developer signing remarks..."
                />
              </div>
            </div>

            {/* Info Banner */}
            <div className="bg-[#FFFDF3] border border-[#FDE68A] rounded-xl p-3 flex items-center gap-2.5 text-[#B45309] text-xs font-bold">
              <AlertCircle className="w-4 h-4 text-[#D97706] flex-shrink-0" />
              <span>Stage marked complete only when both Customer and Developer have signed.</span>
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

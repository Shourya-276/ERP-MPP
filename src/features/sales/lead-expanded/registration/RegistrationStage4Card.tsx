import React from 'react';
import { ChevronUp, ChevronDown, Calendar, MapPin, RotateCcw, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { FieldGroup } from '@/features/sales/lead-expanded/LeadExpandedPrimitives';
import { LockedStageView } from './RegistrationShared';

interface RegistrationStage4CardProps {
  isOpen: boolean;
  isLocked: boolean;
  isCompleted: boolean;
  showReschedule: boolean;
  onToggle: () => void;
  onToggleReschedule: () => void;
  onCompletedChange: (completed: boolean) => void;
  onRequestLock: () => void;
}

/** Accordion card for Stage 4 — Registration Meeting. */
export const RegistrationStage4Card: React.FC<RegistrationStage4CardProps> = ({
  isOpen,
  isLocked,
  isCompleted,
  showReschedule,
  onToggle,
  onToggleReschedule,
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
        <span className="text-sm font-black text-[#60337C]">Stage 4 — Registration Meeting</span>
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border bg-blue-100 text-blue-800 border-blue-200">
          Scheduled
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
            <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-6 pt-2">
              <FieldGroup label="Appointment Date" value="15-Dec-2024" />
              <FieldGroup label="Appointment Time" value="10:30 AM" />
              <FieldGroup label="Registration Office" value="Sub-Registrar Office, Whitefield" />
              <FieldGroup label="Registrar Name" value="Mr. Suresh Babu" />
              <FieldGroup label="Assigned Executive" value="Kiran Mehta" />
              <div className="space-y-1">
                <p className="text-[10px] font-black text-[#60337C]/60 uppercase tracking-widest">Client Attendance</p>
                <span className="inline-block px-2.5 py-0.5 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold border border-emerald-200">
                  Confirmed
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-gray-50 pt-3">
              <div className="space-y-1">
                <label className="text-xs font-black text-[#60337C]">Date</label>
                <div className="relative">
                  <input
                    type="text"
                    defaultValue="15-Dec-2024"
                    className="w-full h-10 bg-[#F9FAFB] border border-gray-200 rounded-xl pl-9 pr-3 text-xs font-bold text-[#60337C] focus:outline-none focus:ring-2 focus:ring-purple-200"
                  />
                  <Calendar className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-black text-[#60337C]">Location</label>
                <div className="relative">
                  <input
                    type="text"
                    defaultValue="Sub-Registrar Office, Whitefield"
                    className="w-full h-10 bg-[#F9FAFB] border border-gray-200 rounded-xl pl-9 pr-3 text-xs font-bold text-[#60337C] focus:outline-none focus:ring-2 focus:ring-purple-200"
                  />
                  <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-black text-[#60337C]">Meeting Notes</label>
              <textarea
                rows={3}
                className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-bold text-[#60337C] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200 resize-none"
                placeholder="Enter meeting notes..."
              />
            </div>

            <div>
              <Button
                variant="outline"
                size="sm"
                onClick={onToggleReschedule}
                className="h-8 text-xs font-bold border-gray-200 text-gray-700 rounded-xl px-4 flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reschedule Appointment
              </Button>
            </div>

            {showReschedule && (
              <div className="bg-[#F9FAFB] border border-gray-200 rounded-2xl p-4 space-y-3 animate-in fade-in duration-150">
                <div className="space-y-1">
                  <label className="text-xs font-black text-[#60337C]">Reason for Rescheduling</label>
                  <textarea
                    rows={2}
                    className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-[#60337C] placeholder:text-gray-400 resize-none"
                    placeholder="Enter reason..."
                  />
                </div>
                <FieldGroup label="New Date" value="—" />
              </div>
            )}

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

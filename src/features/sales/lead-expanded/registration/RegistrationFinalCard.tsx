import React from 'react';
import { ChevronUp, ChevronDown, Upload, Download, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FieldGroup } from '@/features/sales/lead-expanded/LeadExpandedPrimitives';
import { FINAL_VERIFICATION_LEFT, FINAL_VERIFICATION_RIGHT } from './registrationConfig';

interface RegistrationFinalCardProps {
  isOpen: boolean;
  onToggle: () => void;
}

/** Accordion card displaying final registration numbers, agreement downloads, and verification checklist. */
export const RegistrationFinalCard: React.FC<RegistrationFinalCardProps> = ({
  isOpen,
  onToggle,
}) => (
  <div className="bg-white border border-gray-100 rounded-2xl shadow-xs overflow-hidden transition-all hover:border-purple-200">
    <button
      type="button"
      onClick={onToggle}
      className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-[#60337C] select-none cursor-pointer hover:bg-purple-50/20 transition-colors"
    >
      <div className="flex items-center gap-3">
        <span className="text-sm font-black text-[#60337C]">Final Registration</span>
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border bg-emerald-100 text-emerald-800 border-emerald-200">
          Completed
        </span>
      </div>
      <div className="text-purple-400">
        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </div>
    </button>

    {isOpen && (
      <div className="px-5 pb-5 pt-1 border-t border-gray-50 space-y-4 animate-in fade-in duration-150">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-4 gap-x-6 pt-2">
          <FieldGroup label="Registration Number" value="REG-2025-45872" />
          <FieldGroup label="Document Number" value="DOC-2025-9921" />
          <FieldGroup label="Registered Date" value="15-Dec-2025" />
          <FieldGroup label="Registration Authority" value="Sub-Registrar, Whitefield" />
          <div className="space-y-1 col-span-2">
            <p className="text-[10px] font-black text-[#60337C]/60 uppercase tracking-widest">Registered Agreement</p>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="outline"
                className="h-8 text-xs font-bold border-gray-200 text-gray-700 bg-white hover:bg-gray-50 rounded-xl px-3 flex items-center gap-1.5"
              >
                <Upload className="w-3.5 h-3.5" /> Upload Agreement
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="h-8 text-xs font-bold border-gray-200 text-gray-700 bg-white hover:bg-gray-50 rounded-xl px-3 flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> Download Copy
              </Button>
            </div>
          </div>
        </div>

        {/* Final Verification Checklist */}
        <div className="space-y-2 border-t border-gray-50 pt-3">
          <p className="text-xs font-black text-[#60337C]">Final Verification Checklist</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="space-y-2.5">
              {FINAL_VERIFICATION_LEFT.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-bold text-[#60337C]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="space-y-2.5">
              {FINAL_VERIFICATION_RIGHT.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-bold text-[#60337C]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Final Registration Notes */}
        <div className="space-y-1 border-t border-gray-50 pt-3">
          <label className="text-xs font-black text-[#60337C]">Final Registration Notes</label>
          <textarea
            rows={3}
            className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-bold text-[#60337C] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200 resize-none"
            placeholder="Enter final registration notes..."
          />
        </div>
      </div>
    )}
  </div>
);

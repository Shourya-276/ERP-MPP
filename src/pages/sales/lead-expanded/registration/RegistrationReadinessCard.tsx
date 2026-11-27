import React from 'react';
import { ChevronUp, ChevronDown, CheckCircle2, AlertCircle } from 'lucide-react';

interface RegistrationReadinessCardProps {
  isOpen: boolean;
  onToggle: () => void;
}

/** Accordion card summarizing registration readiness milestones and pending items. */
export const RegistrationReadinessCard: React.FC<RegistrationReadinessCardProps> = ({
  isOpen,
  onToggle,
}) => (
  <div className="bg-white border border-gray-100 rounded-2xl shadow-xs overflow-hidden transition-all hover:border-purple-200">
    <button
      type="button"
      onClick={onToggle}
      className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-[#371D45] select-none cursor-pointer hover:bg-purple-50/20 transition-colors"
    >
      <span className="text-sm font-black text-[#371D45]">Registration Readiness</span>
      <div className="text-purple-400">
        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </div>
    </button>

    {isOpen && (
      <div className="px-5 pb-5 pt-3 border-t border-gray-50 space-y-4 animate-in fade-in duration-150">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5 text-xs font-bold text-[#371D45]">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>KYC Completed</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-bold text-gray-500">
              <span className="w-4 h-4 rounded-full border border-gray-300 flex-shrink-0" />
              <span>Stage 2 Completed</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-bold text-[#371D45]">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Registration Appointment Completed</span>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5 text-xs font-bold text-gray-500">
              <span className="w-4 h-4 rounded-full border border-gray-300 flex-shrink-0" />
              <span>Stage 1 Completed</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-bold text-gray-500">
              <span className="w-4 h-4 rounded-full border border-gray-300 flex-shrink-0" />
              <span>Stage 3 Completed</span>
            </div>
          </div>
        </div>

        {/* Summary Banner Card */}
        <div className="bg-[#FFFDF3] border border-[#FDE68A] rounded-2xl p-4 space-y-2">
          <div className="flex items-center gap-2 text-[#B45309] font-black text-xs uppercase tracking-wider">
            <AlertCircle className="w-4 h-4 text-[#D97706] flex-shrink-0" />
            <span>REGISTRATION IN PROGRESS</span>
          </div>
          <div className="space-y-1 text-xs font-bold text-[#B45309]">
            <p className="font-extrabold">Pending Items:</p>
            <ul className="space-y-1 pl-1">
              <li>• Stage 1 (Document Collection) pending</li>
              <li>• Stage 2 (Document Reading) pending</li>
              <li>• Customer Signature Pending</li>
            </ul>
          </div>
        </div>
      </div>
    )}
  </div>
);

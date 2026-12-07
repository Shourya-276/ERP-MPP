import React from 'react';
import { Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';

/** Shared read-only view displayed when a registration stage is locked. */
export const LockedStageView: React.FC = () => (
  <div className="space-y-4 py-2">
    <div className="flex items-center gap-3">
      <div className="w-9 h-5 rounded-full bg-[#4A1D59] flex items-center p-0.5">
        <div className="w-4 h-4 rounded-full bg-white ml-auto shadow-sm" />
      </div>
      <span className="text-xs font-bold text-[#60337C]">Mark Stage Complete</span>
      <span className="flex items-center gap-1 text-xs font-bold text-purple-900">
        <Lock className="w-3 h-3" /> Locked
      </span>
    </div>
    <div className="bg-[#FBF5FF] border border-[#F3E8FF] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#4A1D59] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
          <Lock className="w-4 h-4" />
        </div>
        <div>
          <p className="text-xs font-black text-[#60337C]">
            Stage locked by <span className="text-[#4A1D59]">@rajesh.kumar</span>
          </p>
          <p className="text-[11px] font-bold text-gray-500">Rajesh Kumar · Sales Manager</p>
          <p className="text-[10px] text-gray-400 font-bold">10 Jul 2026, 01:16 pm</p>
        </div>
      </div>
      <span className="self-start sm:self-center px-3 py-1 bg-emerald-100 text-emerald-800 font-bold text-xs rounded-full border border-emerald-200">
        Authorized
      </span>
    </div>
  </div>
);

interface LockStageModalProps {
  onCancel: () => void;
  onConfirm: () => void;
}

/** Confirmation modal displayed before locking a registration stage. */
export const LockStageModal: React.FC<LockStageModalProps> = ({ onCancel, onConfirm }) => (
  <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-150">
    <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl space-y-5 text-center border border-gray-100 animate-in zoom-in-95 duration-200">
      <div className="w-14 h-14 rounded-full bg-purple-100 text-[#4A1D59] flex items-center justify-center mx-auto">
        <Lock className="w-6 h-6" />
      </div>
      <div className="space-y-2">
        <h3 className="text-lg font-black text-[#60337C]">Lock Stage?</h3>
        <p className="text-xs font-bold text-gray-500 leading-relaxed max-w-xs mx-auto">
          Are you sure this stage is completed? Once locked, no further edits can be made to this section.
        </p>
      </div>
      <div className="flex items-center gap-3 pt-1">
        <Button
          variant="outline"
          onClick={onCancel}
          className="flex-1 h-11 border-gray-200 text-[#60337C] font-bold text-sm rounded-2xl hover:bg-gray-50"
        >
          No, Go Back
        </Button>
        <Button
          onClick={onConfirm}
          className="flex-1 h-11 bg-[#4A1D59] hover:bg-[#60337C] text-white font-black text-sm rounded-2xl shadow-sm"
        >
          Yes, Lock Stage
        </Button>
      </div>
    </div>
  </div>
);

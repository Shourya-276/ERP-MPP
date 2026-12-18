import React from 'react';
import { ChevronUp, ChevronDown, Check, Clock, X } from 'lucide-react';
import { KYC_DOCUMENTS } from './registrationConfig';

interface RegistrationKycCardProps {
  isOpen: boolean;
  onToggle: () => void;
}

/** Accordion card displaying KYC document verification statuses and remarks. */
export const RegistrationKycCard: React.FC<RegistrationKycCardProps> = ({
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
        <span className="text-sm font-black text-[#60337C]">KYC Collection Status</span>
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border bg-amber-100 text-amber-800 border-amber-200">
          KYC Pending
        </span>
      </div>
      <div className="text-purple-400">
        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </div>
    </button>

    {isOpen && (
      <div className="px-5 pb-5 pt-1 border-t border-gray-50 space-y-4 animate-in fade-in duration-150">
        <div className="overflow-x-auto rounded-xl border border-gray-100 mt-2">
          <table className="w-full text-left text-xs">
            <thead className="bg-purple-50/30 text-[#60337C] font-black border-b border-purple-100">
              <tr>
                <th className="p-3">Document</th>
                <th className="p-3">Uploaded</th>
                <th className="p-3">Verified</th>
                <th className="p-3">Uploaded Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-bold text-gray-700">
              {KYC_DOCUMENTS.map((row) => (
                <tr key={row.name}>
                  <td className="p-3 text-[#60337C]">{row.name}</td>
                  <td className="p-3">
                    {row.uploaded ? (
                      <span className="flex items-center gap-1 text-emerald-600 font-bold">
                        <Check className="w-3.5 h-3.5" /> Uploaded
                      </span>
                    ) : (
                      <span className="text-gray-400 font-normal">—</span>
                    )}
                  </td>
                  <td className="p-3">
                    {row.status === 'Verified' && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 inline-flex items-center gap-1">
                        <Check className="w-3 h-3" /> Verified
                      </span>
                    )}
                    {row.status === 'Pending' && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200 inline-flex items-center gap-1">
                        <Clock className="w-3 h-3 text-amber-700" /> Pending
                      </span>
                    )}
                    {row.status === 'Rejected' && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200 inline-flex items-center gap-1">
                        <X className="w-3 h-3" /> Rejected
                      </span>
                    )}
                  </td>
                  <td className="p-3 text-gray-500">{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* KYC Status Badge & Remarks */}
        <div className="space-y-2 pt-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black text-[#60337C]">KYC Status</label>
            <span className="px-3 py-0.5 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold">Pending</span>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-black text-[#60337C]">KYC Remarks</label>
            <textarea
              rows={3}
              className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-bold text-[#60337C] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200 resize-none"
              placeholder="Enter KYC remarks..."
            />
          </div>
        </div>
      </div>
    )}
  </div>
);

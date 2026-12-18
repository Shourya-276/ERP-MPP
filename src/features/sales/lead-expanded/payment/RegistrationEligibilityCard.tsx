import React from 'react';
import { cn } from '@/lib/utils';
import {
  REGISTRATION_ELIGIBILITY_ITEMS,
  MISSING_REGISTRATION_REQUIREMENTS,
} from '@/features/sales/lead-expanded/leadExpandedConfig';

/** Displays the Registration Eligibility checklist and missing requirements. */
export const RegistrationEligibilityCard: React.FC = () => (
  <div className="space-y-3">
    <p className="text-xs font-black text-[#60337C]">Registration Eligibility</p>
    <div className="bg-[#FFFCE8] border border-amber-200 rounded-2xl p-4 space-y-4">
      <span className="inline-block px-3 py-1 bg-amber-100 text-amber-800 text-[10px] font-black rounded-lg border border-amber-300 uppercase tracking-wider">
        NOT READY FOR REGISTRATION
      </span>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-y-2 gap-x-4">
        {REGISTRATION_ELIGIBILITY_ITEMS.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span
              className={cn(
                'w-3.5 h-3.5 rounded-full flex-shrink-0 border-2',
                item.done ? 'border-emerald-500 bg-emerald-100' : 'border-gray-300 bg-white'
              )}
            />
            <span className={cn('text-xs font-bold', item.done ? 'text-emerald-700' : 'text-gray-500')}>
              {item.label}
            </span>
          </div>
        ))}
      </div>
      <div>
        <p className="text-[10px] font-black text-amber-800 uppercase tracking-wider mb-2">Missing Requirements:</p>
        <ul className="space-y-1">
          {MISSING_REGISTRATION_REQUIREMENTS.map((item) => (
            <li key={item} className="flex items-center gap-1.5 text-xs font-bold text-amber-700">
              <span className="text-amber-500">›</span> {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

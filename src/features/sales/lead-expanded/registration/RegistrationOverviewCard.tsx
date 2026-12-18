import React from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { FieldGroup } from '@/features/sales/lead-expanded/LeadExpandedPrimitives';

interface RegistrationOverviewCardProps {
  isOpen: boolean;
  onToggle: () => void;
}

/** Accordion card displaying high-level booking and registration overview details. */
export const RegistrationOverviewCard: React.FC<RegistrationOverviewCardProps> = ({
  isOpen,
  onToggle,
}) => (
  <div className="bg-white border border-gray-100 rounded-2xl shadow-xs overflow-hidden transition-all hover:border-purple-200">
    <button
      type="button"
      onClick={onToggle}
      className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-[#60337C] select-none cursor-pointer hover:bg-purple-50/20 transition-colors"
    >
      <span className="text-sm font-black text-[#60337C]">Registration Overview</span>
      <div className="text-purple-400">
        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </div>
    </button>

    {isOpen && (
      <div className="px-5 pb-5 pt-1 border-t border-gray-50 animate-in fade-in duration-150">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-4 gap-x-6 pt-2 text-xs">
          <FieldGroup label="Booking Date" value="12-Sep-2024" />
          <FieldGroup label="Agreement Value" value="₹1,24,50,000" />
          <FieldGroup label="Project Name" value="Prestige Lakeside Habitat" />
          <FieldGroup label="Unit Number" value="B-1204" />
          <FieldGroup label="Customer Name" value="Rajesh Kumar Sharma" />
          <FieldGroup label="Assigned Relationship Manager" value="Priya Nair" />
        </div>
        <div className="mt-4 pt-3 border-t border-gray-50 space-y-1">
          <p className="text-[10px] font-black text-[#60337C]/60 uppercase tracking-widest">Registration Status</p>
          <span className="inline-block px-3 py-1 bg-[#FFF9E7] text-[#B45309] rounded-full text-xs font-bold border border-[#FDE68A]">
            Documentation In Progress
          </span>
        </div>
      </div>
    )}
  </div>
);

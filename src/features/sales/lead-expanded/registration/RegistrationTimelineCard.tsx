import React from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TIMELINE_EVENTS } from './registrationConfig';

interface RegistrationTimelineCardProps {
  isOpen: boolean;
  onToggle: () => void;
}

/** Accordion card displaying the chronological registration milestone timeline. */
export const RegistrationTimelineCard: React.FC<RegistrationTimelineCardProps> = ({
  isOpen,
  onToggle,
}) => (
  <div className="bg-white border border-gray-100 rounded-2xl shadow-xs overflow-hidden transition-all hover:border-purple-200">
    <button
      type="button"
      onClick={onToggle}
      className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-[#60337C] select-none cursor-pointer hover:bg-purple-50/20 transition-colors"
    >
      <span className="text-sm font-black text-[#60337C]">Registration Timeline</span>
      <div className="text-purple-400">
        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </div>
    </button>

    {isOpen && (
      <div className="px-5 pb-6 pt-3 border-t border-gray-50 animate-in fade-in duration-150">
        <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-purple-100">
          {TIMELINE_EVENTS.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div key={idx} className="relative flex items-start gap-4">
                <div className={cn('absolute -left-6 top-0.5 p-1 rounded-full border border-purple-100 z-10', item.iconColor)}>
                  <IconComp className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between text-xs">
                  <div>
                    <p className="font-extrabold text-[#60337C]">{item.title}</p>
                    <p className="text-[10px] text-gray-400 font-bold">{item.date}</p>
                  </div>
                  <span
                    className={cn(
                      'self-start sm:self-center px-2 py-0.5 rounded-full text-[10px] font-bold mt-1 sm:mt-0',
                      item.status === 'Completed' && 'bg-emerald-100 text-emerald-800',
                      item.status === 'In Progress' && 'bg-blue-100 text-blue-800',
                      item.status === 'Pending' && 'bg-gray-100 text-gray-600'
                    )}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    )}
  </div>
);

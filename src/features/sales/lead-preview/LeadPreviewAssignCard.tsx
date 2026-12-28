import React, { useState } from 'react';
import { Check, ChevronDown, X } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const ASSIGN_OPTIONS = [
  { id: 'unassign', label: 'Unassign Lead', subtitle: '(Mark as unassigned)' },
  { id: 'you', label: 'You' },
  { id: 'rohan', label: 'Rohan Sharma' },
  { id: 'rahul', label: 'Rahul Singh' },
  { id: 'sonia', label: 'Sonia Mehta' },
  { id: 'anjali', label: 'Anjali Pokharkar' },
] as const;

interface LeadPreviewAssignCardProps {
  enableReassign?: boolean;
}

export const LeadPreviewAssignCard: React.FC<LeadPreviewAssignCardProps> = ({
  enableReassign = false,
}) => {
  const [assignee, setAssignee] = useState('Sanjana Maurya');
  const [isReassignOpen, setIsReassignOpen] = useState(false);

  const initials = assignee
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-2.5">
      <p className="text-sm font-black text-[#60337C] tracking-tight">Assigned To</p>

      <div className="bg-[#FBF5FF] rounded-2xl p-3.5 border border-purple-100/70 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <Avatar className="w-11 h-11 border-2 border-white shadow-xs shrink-0">
              <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjana" />
              <AvatarFallback className="bg-purple-100 text-purple-900 font-bold text-xs">
                {initials || 'NA'}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="text-sm font-black text-[#60337C] truncate">{assignee}</p>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                Sales Executive
              </p>
            </div>
          </div>

          {enableReassign && (
            <Button
              type="button"
              size="sm"
              onClick={() => setIsReassignOpen((prev) => !prev)}
              className="bg-[#60337C] hover:bg-[#4A1D59] text-white rounded-xl font-bold text-xs px-4 h-9 shrink-0"
            >
              Re-Assign Lead
            </Button>
          )}
        </div>

        {enableReassign && isReassignOpen && (
          <div className="space-y-2 pt-2 border-t border-purple-100">
            <p className="text-xs font-bold text-[#60337C]">Assign to</p>

            <div className="rounded-xl border border-gray-200 bg-white px-3 py-2 flex items-center justify-between text-xs font-medium text-gray-700">
              <span>{assignee}</span>
              <div className="flex items-center gap-1.5 text-gray-400">
                <button
                  type="button"
                  aria-label="Clear assignee"
                  onClick={() => setAssignee('Unassigned')}
                  className="hover:text-gray-700"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
                <ChevronDown className="w-3.5 h-3.5" />
              </div>
            </div>

            <div className="rounded-xl border border-gray-100 bg-white shadow-sm divide-y divide-gray-50 max-h-48 overflow-y-auto">
              {ASSIGN_OPTIONS.map((opt) => {
                const selected = assignee === opt.label;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setAssignee(opt.id === 'unassign' ? 'Unassigned' : opt.label);
                      setIsReassignOpen(false);
                    }}
                    className={cn(
                      'w-full px-3 py-2 flex items-center gap-2.5 text-left text-xs hover:bg-[#FAF7FD]',
                      opt.id === 'unassign' && 'text-[#60337C] font-semibold'
                    )}
                  >
                    <span
                      className={cn(
                        'w-4 h-4 rounded flex items-center justify-center border shrink-0',
                        selected
                          ? 'bg-[#4E2866] border-[#4E2866] text-white'
                          : 'border-gray-300 bg-white'
                      )}
                    >
                      {selected && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <span>
                      {opt.label}{' '}
                      {'subtitle' in opt && (
                        <span className="text-gray-400 font-normal">{opt.subtitle}</span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

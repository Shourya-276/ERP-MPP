/**
 * @file LeadStatusTab.tsx
 * @description Status update tab view for `LeadExpandedPage` including sub-statuses, scheduling, and notes.
 */
import React from 'react';
import {
  Phone,
  Sparkles,
  Calendar,
  User,
  BookOpen,
  ThumbsDown,
  Slash,
  Percent,
  X,
  Calendar as CalendarIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import DateTimePicker from '@/components/dashboard/sales/DateTimePicker';
import { cn } from '@/lib/utils';
import { SUB_STATUSES } from './leadExpandedConfig';

interface LeadStatusTabProps {
  selectedStatus: string | null;
  onSelectStatus: (status: string | null) => void;
  selectedSubStatus: string | null;
  onSelectSubStatus: (subStatus: string | null) => void;
  scheduledDate: string;
  onScheduledDateChange: (date: string) => void;
  isPickerOpen: boolean;
  onPickerOpenChange: (open: boolean) => void;
  discountedDate: string;
  onDiscountedDateChange: (date: string) => void;
  discountedRate: string;
  onDiscountedRateChange: (rate: string) => void;
  isDiscountedDatePickerOpen: boolean;
  onDiscountedDatePickerOpenChange: (open: boolean) => void;
  notesText: string;
  onNotesTextChange: (text: string) => void;
  onCancel: () => void;
}

const STATUS_OPTIONS = [
  { name: 'Callback', icon: Phone },
  { name: 'Expression Of Interest', icon: Sparkles },
  { name: 'Schedule Meeting', icon: Calendar },
  { name: 'Schedule Site Visit', icon: User },
  { name: 'Book', icon: BookOpen },
  { name: 'Not Interested', icon: ThumbsDown },
  { name: 'Drop', icon: Slash },
  { name: 'Discounted Rate', icon: Percent },
] as const;

const SCHEDULE_ENABLED_STATUSES = ['Callback', 'Schedule Meeting', 'Schedule Site Visit'];

/** Status editing panel supporting primary statuses, sub-statuses, date/rate inputs, and notes. */
export const LeadStatusTab: React.FC<LeadStatusTabProps> = ({
  selectedStatus,
  onSelectStatus,
  selectedSubStatus,
  onSelectSubStatus,
  scheduledDate,
  onScheduledDateChange,
  isPickerOpen,
  onPickerOpenChange,
  discountedDate,
  onDiscountedDateChange,
  discountedRate,
  onDiscountedRateChange,
  isDiscountedDatePickerOpen,
  onDiscountedDatePickerOpenChange,
  notesText,
  onNotesTextChange,
  onCancel,
}) => (
  <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
    {/* Update Status Card */}
    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-purple-100/70 space-y-6">
      <div className="space-y-4">
        <h3 className="text-base font-black text-[#371D45] tracking-tight">Update Status</h3>

        {!selectedStatus || selectedStatus === 'Book' ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {STATUS_OPTIONS.map(({ name, icon: Icon }) => (
              <button
                key={name}
                onClick={() => onSelectStatus(name)}
                className={cn(
                  'px-4 py-3.5 rounded-2xl text-xs font-black border transition-all flex items-center gap-2.5 shadow-2xs active:scale-95 cursor-pointer',
                  selectedStatus === name
                    ? 'bg-[#4A1D59] text-white border-[#4A1D59]'
                    : 'border-gray-200 text-[#371D45] hover:border-[#4A1D59] hover:bg-purple-50/50 bg-white'
                )}
              >
                <Icon className={cn('w-4 h-4 shrink-0', selectedStatus === name ? 'text-white' : 'text-purple-600')} />
                <span className="truncate">{name}</span>
              </button>
            ))}
          </div>
        ) : selectedStatus === 'Discounted Rate' ? (
          <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3">
              <div className="bg-[#FFF6D8] border border-[#FFE7A5] px-5 py-2 rounded-xl text-xs font-black text-[#371D45] shadow-xs flex items-center gap-3">
                Discounted Rate
              </div>
              <button
                type="button"
                onClick={() => {
                  onSelectStatus(null);
                  onSelectSubStatus(null);
                  onDiscountedDateChange('');
                  onDiscountedRateChange('');
                }}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-4 h-4 text-gray-700" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-black text-[#371D45] tracking-tight block">Date</label>
                <Popover open={isDiscountedDatePickerOpen} onOpenChange={onDiscountedDatePickerOpenChange}>
                  <PopoverTrigger asChild>
                    <div className="relative cursor-pointer group">
                      <Input
                        value={discountedDate}
                        onChange={(e) => onDiscountedDateChange(e.target.value)}
                        placeholder="19/06/2025"
                        className="h-12 rounded-xl border-gray-200 focus:ring-[#371D45] bg-white px-4 font-bold text-xs text-[#371D45] placeholder:text-gray-400 group-hover:border-purple-200 transition-all cursor-pointer"
                      />
                      <CalendarIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    </div>
                  </PopoverTrigger>
                  <PopoverContent className="p-0 border-none bg-transparent shadow-none w-auto" align="start">
                    <DateTimePicker
                      onSet={(val) => {
                        onDiscountedDateChange(val);
                        onDiscountedDatePickerOpenChange(false);
                      }}
                      onCancel={() => onDiscountedDatePickerOpenChange(false)}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-[#371D45] tracking-tight block">Discounted Rate</label>
                <Input
                  value={discountedRate}
                  onChange={(e) => onDiscountedRateChange(e.target.value)}
                  placeholder="₹75 LPA, 5% Discount"
                  className="h-12 rounded-xl border-gray-200 focus:ring-[#371D45] bg-white px-4 font-bold text-xs text-[#371D45] placeholder:text-gray-400 hover:border-purple-200 transition-all"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3">
              <div className="bg-[#FFF6D8] border border-[#FFE7A5] px-5 py-2 rounded-xl text-xs font-black text-[#371D45] shadow-xs flex items-center gap-3">
                {selectedStatus}
              </div>
              <button
                onClick={() => {
                  onSelectStatus(null);
                  onSelectSubStatus(null);
                }}
                className="p-1.5 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            {SUB_STATUSES[selectedStatus] && SUB_STATUSES[selectedStatus].length > 0 && (
              <div className="flex flex-wrap gap-2">
                {SUB_STATUSES[selectedStatus].map((sub) => (
                  <button
                    key={sub}
                    onClick={() => onSelectSubStatus(sub)}
                    className={cn(
                      'px-4 py-2 rounded-xl text-xs font-black border transition-all active:scale-95 cursor-pointer',
                      selectedSubStatus === sub
                        ? 'bg-[#371D45] border-[#371D45] text-white shadow-md'
                        : 'bg-white border-gray-200 text-gray-600 hover:border-purple-200 hover:bg-purple-50/40'
                    )}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            )}

            {SCHEDULE_ENABLED_STATUSES.includes(selectedStatus || '') && (
              <div className="space-y-2 max-w-sm pt-2">
                <label className="text-xs font-black text-[#371D45] tracking-tight block">Schedule Date</label>
                <Popover open={isPickerOpen} onOpenChange={onPickerOpenChange}>
                  <PopoverTrigger asChild>
                    <div className="relative cursor-pointer group">
                      <Input
                        readOnly
                        value={scheduledDate}
                        placeholder="ex. 19/06/2025, 12:00 pm"
                        className="h-12 rounded-xl border-gray-200 focus:ring-[#371D45] bg-white px-4 font-bold text-xs text-gray-600 cursor-pointer group-hover:border-purple-200 transition-all"
                      />
                      <CalendarIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    </div>
                  </PopoverTrigger>
                  <PopoverContent className="p-0 border-none bg-transparent shadow-none w-auto" align="start">
                    <DateTimePicker
                      onSet={(val) => {
                        onScheduledDateChange(val);
                        onPickerOpenChange(false);
                      }}
                      onCancel={() => onPickerOpenChange(false)}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            )}
          </div>
        )}
      </div>
    </div>

    {/* Notes Card */}
    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-purple-100/70 space-y-4">
      <h3 className="text-base font-black text-[#371D45] tracking-tight">Notes</h3>
      <Textarea
        value={notesText}
        onChange={(e) => onNotesTextChange(e.target.value)}
        placeholder="ex. I want to say"
        className="min-h-[140px] rounded-2xl border-gray-200 focus:ring-[#371D45] bg-white p-4 font-bold text-xs text-[#371D45]"
      />
    </div>

    {/* Action Buttons Card */}
    <div className="bg-white rounded-3xl p-6 shadow-xs border border-purple-100/70 flex items-center justify-end gap-3">
      <Button
        variant="outline"
        onClick={onCancel}
        className="h-11 rounded-xl text-gray-600 font-bold border-gray-200 px-6 text-xs hover:bg-gray-50"
      >
        Cancel
      </Button>
      <Button className="h-11 rounded-xl bg-[#4A1D59] hover:bg-[#351C43] text-white font-black text-xs uppercase tracking-widest px-6 shadow-md">
        Save and Next
      </Button>
      <Button className="h-11 rounded-xl bg-[#371D45] hover:bg-[#25132F] text-white font-black text-xs uppercase tracking-widest px-6 shadow-md">
        Save and Close
      </Button>
    </div>
  </div>
);

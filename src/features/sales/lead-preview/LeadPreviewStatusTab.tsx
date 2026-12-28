import React from 'react';
import { User, MessageCircle, X, Calendar as CalendarIcon } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import DateTimePicker from '@/components/common/DateTimePicker';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface LeadPreviewStatusTabProps {
  selectedStatus: string | null;
  onSelectStatus: (status: string | null) => void;
  selectedSubStatus: string | null;
  onSelectSubStatus: (subStatus: string | null) => void;
  subStatuses: Record<string, string[]>;
  needsDate: boolean;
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
  showDiscountedRate?: boolean;
}

/** Status mini-tab content inside LeadPreviewPanel. */
export const LeadPreviewStatusTab: React.FC<LeadPreviewStatusTabProps> = ({
  selectedStatus,
  onSelectStatus,
  selectedSubStatus,
  onSelectSubStatus,
  subStatuses,
  needsDate,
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
  showDiscountedRate = true,
}) => (
  <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
    {!selectedStatus ? (
      <div className="space-y-8">
        <div className="space-y-4">
          <h3 className="text-lg font-black text-[#60337C] tracking-tight">Current Lead Status</h3>
          <div className="bg-[#FFF8E7] border border-[#FFE7A5] rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-3 text-amber-900">
              <User className="w-4 h-4" />
              <span className="text-xs font-black">Not Interested - Unmatched Budget</span>
            </div>
            <div className="flex items-center gap-3 text-amber-900/60 pl-7">
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="text-[11px] font-bold italic">Not interested</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {['Callback', 'Schedule Meeting', 'Schedule Site Visit', 'Book', ...(showDiscountedRate ? ['Discounted Rate'] : []), 'Not Interested', 'Drop', 'Expression Of Interest'].map(action => (
            <button
              key={action}
              onClick={() => onSelectStatus(action)}
              className="px-6 py-3 rounded-xl text-[11px] font-black border-2 border-gray-100 text-gray-600 hover:border-[#60337C] hover:text-[#60337C] bg-white transition-all active:scale-95 cursor-pointer"
            >
              {action}
            </button>
          ))}
        </div>
      </div>
    ) : selectedStatus === 'Discounted Rate' ? (
      <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center gap-3">
          <div className="bg-[#FFF6D8] border border-[#FFE7A5] px-6 py-2.5 rounded-xl text-[11px] font-black text-[#60337C] shadow-xs flex items-center gap-4">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="space-y-2">
            <label className="text-base font-black text-[#60337C] tracking-tight block">
              Date
            </label>
            <Popover open={isDiscountedDatePickerOpen} onOpenChange={onDiscountedDatePickerOpenChange}>
              <PopoverTrigger asChild>
                <div className="relative cursor-pointer group">
                  <Input
                    value={discountedDate}
                    onChange={(e) => onDiscountedDateChange(e.target.value)}
                    placeholder="19/06/2025"
                    className="h-14 rounded-2xl border-gray-200 focus:ring-[#60337C] bg-white px-5 font-bold text-sm text-[#60337C] placeholder:text-gray-400 group-hover:border-purple-200 transition-all cursor-pointer"
                  />
                  <CalendarIcon className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
              </PopoverTrigger>
              <PopoverContent className="p-0 border-none bg-transparent shadow-none w-auto" align="start">
                <DateTimePicker
                  onSet={(val) => { onDiscountedDateChange(val); onDiscountedDatePickerOpenChange(false); }}
                  onCancel={() => onDiscountedDatePickerOpenChange(false)}
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="space-y-2">
            <label className="text-base font-black text-[#60337C] tracking-tight block">
              Discounted Rate
            </label>
            <Input
              value={discountedRate}
              onChange={(e) => onDiscountedRateChange(e.target.value)}
              placeholder="₹75 LPA, 5% Discount"
              className="h-14 rounded-2xl border-gray-200 focus:ring-[#60337C] bg-white px-5 font-bold text-sm text-[#60337C] placeholder:text-gray-400 hover:border-purple-200 transition-all"
            />
          </div>
        </div>
      </div>
    ) : (
      <div className="space-y-8 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center gap-3">
          <div className="bg-[#FFF6D8] border border-[#FFE7A5] px-6 py-2.5 rounded-xl text-[11px] font-black text-[#60337C] shadow-sm flex items-center gap-4">
            {selectedStatus}
          </div>
          <button
            onClick={() => { onSelectStatus(null); onSelectSubStatus(null); }}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {subStatuses[selectedStatus]?.map(sub => (
            <button
              key={sub}
              onClick={() => onSelectSubStatus(sub)}
              className={cn(
                "px-5 py-2.5 rounded-xl text-[11px] font-black border-2 transition-all active:scale-95 cursor-pointer",
                selectedSubStatus === sub
                  ? "bg-[#60337C] border-[#60337C] text-white shadow-lg"
                  : "bg-white border-gray-100 text-gray-400 hover:border-purple-200"
              )}
            >
              {sub}
            </button>
          ))}
        </div>

        {needsDate && (
          <div className="space-y-3">
            <p className="text-base font-black text-[#60337C] tracking-tight">Schedule Date</p>
            <Popover open={isPickerOpen} onOpenChange={onPickerOpenChange}>
              <PopoverTrigger asChild>
                <div className="relative cursor-pointer group">
                  <Input
                    readOnly
                    value={scheduledDate}
                    placeholder="ex. 19/06/2025, 12:00 pm"
                    className="h-14 rounded-2xl border-gray-200 focus:ring-[#60337C] bg-white px-6 font-bold text-gray-500 cursor-pointer group-hover:border-purple-200 transition-all"
                  />
                  <CalendarIcon className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
              </PopoverTrigger>
              <PopoverContent className="p-0 border-none bg-transparent shadow-none w-auto" align="start">
                <DateTimePicker
                  onSet={(val) => { onScheduledDateChange(val); onPickerOpenChange(false); }}
                  onCancel={() => onPickerOpenChange(false)}
                />
              </PopoverContent>
            </Popover>
          </div>
        )}
      </div>
    )}

    <div className="space-y-3">
      <p className="text-sm font-black text-[#60337C] tracking-tight">Assigned To</p>
      <div className="bg-[#FBF2FF] rounded-[24px] p-4 flex items-center gap-4 border border-purple-100">
        <Avatar className="w-12 h-12 border-2 border-white">
          <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjana" />
          <AvatarFallback>SM</AvatarFallback>
        </Avatar>
        <p className="text-sm font-black text-[#60337C]">Sanjana Maurya</p>
      </div>
    </div>

    <div className="space-y-3">
      <p className="text-sm font-black text-[#60337C] tracking-tight">Notes</p>
      <Textarea
        placeholder="ex. I want to say"
        className="min-h-[120px] rounded-2xl border-gray-200 focus:ring-[#60337C] bg-white p-4 font-bold text-sm"
      />
    </div>
  </div>
);

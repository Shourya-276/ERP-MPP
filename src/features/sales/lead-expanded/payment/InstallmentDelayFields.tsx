import React from 'react';
import { DELAY_TYPE_OPTIONS, inputCls, labelCls, selectCls } from '@/features/sales/lead-expanded/leadExpandedConfig';

interface InstallmentDelayFieldsProps {
  paymentDelayed: boolean;
  onPaymentDelayedChange: (delayed: boolean) => void;
  delayType: string;
  onDelayTypeChange: (value: string) => void;
  delayDuration: string;
  onDelayDurationChange: (value: string) => void;
  customDelayDate: string;
  onCustomDelayDateChange: (value: string) => void;
  delayRemarks: string;
  onDelayRemarksChange: (value: string) => void;
}

/** Payment delay tracking controls inside the installment update drawer. */
export const InstallmentDelayFields: React.FC<InstallmentDelayFieldsProps> = ({
  paymentDelayed,
  onPaymentDelayedChange,
  delayType,
  onDelayTypeChange,
  delayDuration,
  onDelayDurationChange,
  customDelayDate,
  onCustomDelayDateChange,
  delayRemarks,
  onDelayRemarksChange,
}) => (
  <div className="space-y-3">
    <p className="text-xs font-black text-[#60337C]">Payment Delay</p>
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <input
        type="checkbox"
        checked={paymentDelayed}
        onChange={(e) => {
          onPaymentDelayedChange(e.target.checked);
          if (!e.target.checked) {
            onDelayTypeChange('');
            onDelayDurationChange('');
            onCustomDelayDateChange('');
            onDelayRemarksChange('');
          }
        }}
        className="w-4 h-4 rounded border-gray-300 accent-[#60337C] cursor-pointer"
      />
      <span className="text-xs font-bold text-[#60337C]">Payment Delayed</span>
    </label>

    {paymentDelayed && (
      <div className="space-y-4 pl-1 animate-in fade-in duration-150">
        {/* Delay Type */}
        <div className="space-y-2">
          <p className="text-xs font-black text-[#60337C]">Delay Type</p>
          <div className="flex flex-wrap gap-3">
            {DELAY_TYPE_OPTIONS.map((opt) => (
              <label key={opt} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="delayType"
                  value={opt}
                  checked={delayType === opt}
                  onChange={() => onDelayTypeChange(opt)}
                  className="accent-[#60337C] cursor-pointer"
                />
                <span className="text-xs font-bold text-gray-700">{opt}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Delay Duration */}
        <div className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-[160px]">
            <label className={labelCls}>Delay Duration</label>
            <div className="relative">
              <select
                value={delayDuration}
                onChange={(e) => {
                  onDelayDurationChange(e.target.value);
                  if (e.target.value !== 'Custom') onCustomDelayDateChange('');
                }}
                className={selectCls}
              >
                <option value="">Select</option>
                <option value="1 Day">1 Day</option>
                <option value="3 Days">3 Days</option>
                <option value="7 Days">7 Days</option>
                <option value="15 Days">15 Days</option>
                <option value="Custom">Custom</option>
              </select>
            </div>
          </div>
          {delayDuration === 'Custom' && (
            <div className="flex-1 min-w-[160px]">
              <label className={labelCls}>Custom Delay Date</label>
              <input
                type="date"
                className={inputCls}
                value={customDelayDate}
                onChange={(e) => onCustomDelayDateChange(e.target.value)}
              />
            </div>
          )}
        </div>

        {/* Remarks */}
        <div>
          <label className={labelCls}>Remarks</label>
          <textarea
            className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-[#60337C] placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all resize-none"
            rows={3}
            placeholder="Add remarks..."
            value={delayRemarks}
            onChange={(e) => onDelayRemarksChange(e.target.value)}
          />
          <p className="text-[10px] text-gray-400 mt-1">Remarks will automatically sync to Notes Timeline.</p>
        </div>
      </div>
    )}
  </div>
);

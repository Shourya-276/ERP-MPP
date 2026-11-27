import React from 'react';

/** Displays the auto-synced Payment Plan summary card. */
export const PaymentPlanCard: React.FC = () => (
  <div className="space-y-2">
    <div className="flex items-center gap-2">
      <p className="text-xs font-black text-[#371D45]">Payment Plan</p>
      <span className="px-2.5 py-0.5 bg-purple-100 text-purple-800 rounded-full text-[10px] font-bold">
        Auto-synced from Booking
      </span>
    </div>
    <div className="bg-white border border-gray-100 rounded-2xl p-4 space-y-3">
      <div className="grid grid-cols-3 gap-4 text-xs font-bold text-gray-700">
        <div>
          <p className="text-[10px] text-gray-400 mb-0.5">Payment Plan</p>
          <p>Construction Linked Plan</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-400 mb-0.5">Duration</p>
          <p>18 Months</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-400 mb-0.5">Booking Amount</p>
          <p>₹5,00,000</p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 text-xs font-bold text-gray-700">
        <div>
          <p className="text-[10px] text-gray-400 mb-0.5">Agreement Value</p>
          <p>₹1,20,00,000</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-400 mb-0.5">GST Applicable</p>
          <p>Yes</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-400 mb-0.5">Stamp Duty Applicable</p>
          <p>Yes</p>
        </div>
      </div>
    </div>
  </div>
);

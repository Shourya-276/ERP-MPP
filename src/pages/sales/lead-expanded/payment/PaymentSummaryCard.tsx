import React from 'react';

/** Displays the Payment Summary metrics and collection progress bar. */
export const PaymentSummaryCard: React.FC = () => (
  <div className="space-y-3">
    <p className="text-xs font-black text-[#60337C]">Payment Summary</p>
    <div className="bg-white border border-gray-100 rounded-2xl p-4 space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-4 text-xs">
        <div>
          <p className="text-[10px] text-gray-400 mb-0.5">Agreement Value</p>
          <p className="font-black text-[#60337C]">₹1,20,00,000</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-400 mb-0.5">Total Amount Received</p>
          <p className="font-black text-emerald-600">₹5,00,000</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-400 mb-0.5">Total Outstanding</p>
          <p className="font-black text-red-500">₹1,15,00,000</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-400 mb-0.5">GST Outstanding</p>
          <p className="font-black text-red-500">₹4,80,000</p>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-4 text-xs">
        <div>
          <p className="text-[10px] text-gray-400 mb-0.5">Stamp Duty Outstanding</p>
          <p className="font-black text-[#60337C]">₹0</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-400 mb-0.5">Installments Paid</p>
          <p className="font-black text-[#60337C]">1 of 6</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-400 mb-0.5">Installments Remaining</p>
          <p className="font-black text-[#60337C]">5</p>
        </div>
      </div>
      {/* Progress Bar */}
      <div>
        <div className="flex justify-between text-[10px] font-bold text-gray-400 mb-1">
          <span>Collection Progress</span>
          <span>17% Collected</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2">
          <div className="bg-[#4A1D59] h-2 rounded-full" style={{ width: '17%' }} />
        </div>
      </div>
    </div>
  </div>
);

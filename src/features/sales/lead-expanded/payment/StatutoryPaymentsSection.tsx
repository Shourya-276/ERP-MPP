import React from 'react';
import { cn } from '@/lib/utils';
import { STATUTORY_PAYMENT_ROWS } from '@/features/sales/lead-expanded/leadExpandedConfig';

/** Displays the Statutory Payments table and charge summary totals. */
export const StatutoryPaymentsSection: React.FC = () => (
  <div className="space-y-3">
    <p className="text-xs font-black text-[#60337C]">Statutory Payments</p>
    <div className="overflow-x-auto rounded-2xl border border-gray-100">
      <table className="w-full text-left text-xs">
        <thead className="bg-purple-50/50 text-[#60337C] font-black border-b border-purple-100">
          <tr>
            <th className="p-3">Charge Type</th>
            <th className="p-3">Amount</th>
            <th className="p-3">Status</th>
            <th className="p-3">Payment Date</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 font-bold text-gray-700">
          {STATUTORY_PAYMENT_ROWS.map((row) => (
            <tr key={row.type}>
              <td className="p-3">{row.type}</td>
              <td className="p-3">{row.amount}</td>
              <td className="p-3">
                <span
                  className={cn(
                    'px-2 py-0.5 rounded-full text-[10px]',
                    row.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                  )}
                >
                  {row.status}
                </span>
              </td>
              <td className="p-3">{row.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="flex gap-8 text-xs font-bold pt-1">
      <div>
        <span className="text-gray-500">Total Statutory Charges</span>{' '}
        <span className="text-[#60337C] ml-2">₹4,35,000</span>
      </div>
      <div>
        <span className="text-gray-500">Paid</span> <span className="text-emerald-600 ml-2">₹2,65,000</span>
      </div>
      <div>
        <span className="text-gray-500">Outstanding</span> <span className="text-red-500 ml-2">₹1,70,000</span>
      </div>
    </div>
  </div>
);

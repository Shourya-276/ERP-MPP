import React from 'react';
import { cn } from '@/lib/utils';
import { GST_ROWS } from '@/features/sales/lead-expanded/leadExpandedConfig';

/** Displays the GST Tracking table and GST summary totals. */
export const GstTrackingSection: React.FC = () => (
  <div className="space-y-3">
    <p className="text-xs font-black text-[#60337C]">GST Tracking</p>
    <div className="overflow-x-auto rounded-2xl border border-gray-100">
      <table className="w-full text-left text-xs">
        <thead className="bg-purple-50/50 text-[#60337C] font-black border-b border-purple-100">
          <tr>
            <th className="p-3">GST Stage</th>
            <th className="p-3">Amount</th>
            <th className="p-3">Due Date</th>
            <th className="p-3">Paid Date</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 font-bold text-gray-700">
          {GST_ROWS.map((row) => (
            <tr key={row.stage}>
              <td className="p-3">{row.stage}</td>
              <td className="p-3">{row.amount}</td>
              <td className="p-3">{row.dueDate}</td>
              <td className="p-3">{row.paidDate}</td>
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
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="flex gap-8 text-xs font-bold pt-1">
      <div>
        <span className="text-gray-500">Total GST</span> <span className="text-[#60337C] ml-2">₹6,00,000</span>
      </div>
      <div>
        <span className="text-gray-500">GST Paid</span> <span className="text-emerald-600 ml-2">₹1,20,000</span>
      </div>
      <div>
        <span className="text-gray-500">GST Outstanding</span> <span className="text-red-500 ml-2">₹4,80,000</span>
      </div>
    </div>
  </div>
);

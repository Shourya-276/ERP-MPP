import React from 'react';
import { Plus, Calendar } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { getPaymentPlanMilestones } from '@/features/sales/cost-sheet/costSheetHelpers';

interface CustomRow {
  milestone: string;
  percentage: string;
}

interface CostSheetPaymentScheduleSectionProps {
  paymentPlan: string;
  onPaymentPlanChange: (value: string) => void;
  customRows: CustomRow[];
  onUpdateCustomRow: (index: number, field: 'milestone' | 'percentage', value: string) => void;
  onAddCustomRow: () => void;
  totalCustomPercentage: number;
}

/** Payment Schedule block inside the Cost Sheet editor. */
export const CostSheetPaymentScheduleSection: React.FC<CostSheetPaymentScheduleSectionProps> = ({
  paymentPlan,
  onPaymentPlanChange,
  customRows,
  onUpdateCustomRow,
  onAddCustomRow,
  totalCustomPercentage,
}) => (
  <div className="border border-[#E9DDF4] rounded-[20px] overflow-hidden bg-white shadow-sm">
    <div className="bg-[#F8F5FB] px-5 py-3.5 border-b border-[#E9DDF4] flex items-center gap-2.5 text-[#60337C]">
      <Calendar className="w-4 h-4 text-[#60337C]" />
      <span className="text-xs font-black uppercase tracking-wider">Payment Schedule</span>
    </div>

    <div className="p-5 space-y-4">
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#60337C]">Select Payment Plan</Label>
        <Select value={paymentPlan} onValueChange={onPaymentPlanChange}>
          <SelectTrigger className="h-11 rounded-xl bg-white border-gray-200 font-bold text-xs focus:ring-purple-200 text-gray-500">
            <SelectValue placeholder="Select Payment Plan" />
          </SelectTrigger>
          <SelectContent className="rounded-xl border-gray-150">
            <SelectItem value="select-plan">Select Payment Plan</SelectItem>
            <SelectItem value="20-80 Scheme">20-80 Scheme</SelectItem>
            <SelectItem value="25-25-25-25">25-25-25-25</SelectItem>
            <SelectItem value="10-90 Scheme">10-90 Scheme</SelectItem>
            <SelectItem value="Construction Linked Plan (CLP)">Construction Linked Plan (CLP)</SelectItem>
            <SelectItem value="Custom">Custom</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Predefined plans tables */}
      {paymentPlan && paymentPlan !== 'Custom' && paymentPlan !== 'select-plan' && (
        <div className="border border-[#E9DDF4] rounded-2xl overflow-hidden mt-4 animate-in fade-in duration-200">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FBF2FF] text-[#60337C] text-[10px] font-black uppercase tracking-wider border-b border-[#E9DDF4]">
                <th className="p-4 w-24">SR. NO.</th>
                <th className="p-4">MILESTONE / STAGE</th>
                <th className="p-4 w-32 text-right">% OF TOTAL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E9DDF4] bg-white">
              {getPaymentPlanMilestones(paymentPlan).map((milestone) => (
                <tr key={milestone.sr}>
                  <td className="p-4 text-xs font-bold text-gray-400">{milestone.sr}</td>
                  <td className="p-4 text-xs font-bold text-gray-700">{milestone.milestone}</td>
                  <td className="p-4 text-xs font-bold text-gray-700 text-right">{milestone.percentage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Custom scheme table */}
      {paymentPlan === 'Custom' && (
        <div className="border border-[#E9DDF4] rounded-2xl overflow-hidden mt-4 animate-in fade-in duration-200">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FBF2FF] text-[#60337C] text-[10px] font-black uppercase tracking-wider border-b border-[#E9DDF4]">
                <th className="p-4 w-24">SR. NO.</th>
                <th className="p-4">MILESTONE / STAGE</th>
                <th className="p-4 w-32 text-right">% OF TOTAL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E9DDF4] bg-white">
              {customRows.map((row, idx) => (
                <tr key={idx}>
                  <td className="p-4 text-xs font-bold text-gray-400">{idx + 1}</td>
                  <td className="p-4">
                    <Input
                      value={row.milestone}
                      onChange={e => onUpdateCustomRow(idx, 'milestone', e.target.value)}
                      placeholder="Enter milestone"
                      className="h-9 bg-slate-50/50 border-none font-bold text-xs focus-visible:ring-purple-100"
                    />
                  </td>
                  <td className="p-4">
                    <div className="relative w-24 ml-auto">
                      <Input
                        value={row.percentage}
                        onChange={e => onUpdateCustomRow(idx, 'percentage', e.target.value)}
                        placeholder="%"
                        type="number"
                        className="h-9 pr-6 bg-slate-50/50 border-none font-bold text-xs text-right focus-visible:ring-purple-100"
                      />
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-black text-gray-400">%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="bg-[#F8F5FB] px-5 py-3 flex items-center justify-between border-t border-[#E9DDF4]">
            <button
              type="button"
              onClick={onAddCustomRow}
              className="text-[#1E75BB] hover:text-blue-700 text-xs font-black flex items-center gap-1 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" /> Add Row
            </button>
            <span className="text-xs font-black text-[#60337C]">
              Total: <span className={cn(totalCustomPercentage === 100 ? "text-green-600" : "text-orange-600")}>{totalCustomPercentage}%</span>
            </span>
          </div>
        </div>
      )}

      {/* Plan success status alert banner */}
      {paymentPlan && paymentPlan !== 'select-plan' && (
        <div className="bg-[#E8F7F0] border border-[#C3F2D9] rounded-xl px-4 py-3 flex items-center gap-2 text-[#0A6C3F] font-bold text-xs mt-4 animate-in fade-in duration-200">
          <div className="w-4 h-4 rounded-full bg-[#0A6C3F] flex items-center justify-center text-white text-[9px] font-black">✓</div>
          <span>Payment Plan Selected: <span className="font-black">{paymentPlan}</span></span>
        </div>
      )}
    </div>
  </div>
);

import React from 'react';
import {
  Plus,
  ChevronDown,
  Eye,
  EyeOff,
  Tag,
  Calendar,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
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
import {
  getGstAmount,
  getStampDutyAmount,
  getMetroCessAmount,
  getPaymentPlanMilestones,
} from './costSheetHelpers';

interface CustomRow {
  milestone: string;
  percentage: string;
}

interface CostSheetEditorViewProps {
  onOpenHistory: () => void;
  clientName: string;
  onClientNameChange: (value: string) => void;
  projectName: string;
  onProjectNameChange: (value: string) => void;
  configuration: string;
  onConfigurationChange: (value: string) => void;
  floor: string;
  onFloorChange: (value: string) => void;
  unitNumber: string;
  onUnitNumberChange: (value: string) => void;
  reraCarpetArea: string;
  onReraCarpetAreaChange: (value: string) => void;
  ratePsf: string;
  onRatePsfChange: (value: string) => void;
  selectedGst: string;
  onSelectedGstChange: (value: string) => void;
  selectedStamp: string;
  onSelectedStampChange: (value: string) => void;
  selectedMetroCess: string;
  onSelectedMetroCessChange: (value: string) => void;
  onOpenAgreement: () => void;
  carParkingCount: number;
  onCarParkingCountChange: (count: number) => void;
  isDiscountVisible: boolean;
  onToggleDiscountVisible: () => void;
  occasionOffer: string;
  onOccasionOfferChange: (value: string) => void;
  discountRate: string;
  onDiscountRateChange: (value: string) => void;
  discountAmount: string;
  onDiscountAmountChange: (value: string) => void;
  originalRate: string;
  onOriginalRateChange: (value: string) => void;
  paymentPlan: string;
  onPaymentPlanChange: (value: string) => void;
  customRows: CustomRow[];
  onUpdateCustomRow: (index: number, field: 'milestone' | 'percentage', value: string) => void;
  onAddCustomRow: () => void;
  totalCustomPercentage: number;
  onGenerate: () => void;
}

/** Interactive Cost Sheet form view (View 1). */
export const CostSheetEditorView: React.FC<CostSheetEditorViewProps> = ({
  onOpenHistory,
  clientName,
  onClientNameChange,
  projectName,
  onProjectNameChange,
  configuration,
  onConfigurationChange,
  floor,
  onFloorChange,
  unitNumber,
  onUnitNumberChange,
  reraCarpetArea,
  onReraCarpetAreaChange,
  ratePsf,
  onRatePsfChange,
  selectedGst,
  onSelectedGstChange,
  selectedStamp,
  onSelectedStampChange,
  selectedMetroCess,
  onSelectedMetroCessChange,
  onOpenAgreement,
  carParkingCount,
  onCarParkingCountChange,
  isDiscountVisible,
  onToggleDiscountVisible,
  occasionOffer,
  onOccasionOfferChange,
  discountRate,
  onDiscountRateChange,
  discountAmount,
  onDiscountAmountChange,
  originalRate,
  onOriginalRateChange,
  paymentPlan,
  onPaymentPlanChange,
  customRows,
  onUpdateCustomRow,
  onAddCustomRow,
  totalCustomPercentage,
  onGenerate,
}) => (
  <div className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar bg-white">
    {/* Sub-header Bar */}
    <div className="flex items-center justify-between">
      <div
        onClick={onOpenHistory}
        className="flex items-center gap-2 px-4 py-2 bg-[#F6EEFD] border border-[#E9D9F8] rounded-full text-xs font-black text-[#4A1D59] cursor-pointer shadow-sm hover:bg-[#ebd9fc] transition-colors"
      >
        <span>Cost Sheet 3 — Current</span>
        <span className="bg-[#FFF6D8] border border-[#FFE7A5] text-[#C45E12] text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
          Pending
        </span>
        <ChevronDown className="w-3.5 h-3.5" />
      </div>

      <div className="text-sm font-black text-[#4A1D59]">
        Date: <span className="text-gray-500 font-bold">12-01-2026</span>
      </div>
    </div>

    {/* Row 1: Client & Project Info */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#4A1D59]">Client Name <span className="text-red-500">*</span></Label>
        <Input
          value={clientName}
          onChange={(e) => onClientNameChange(e.target.value)}
          className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#4A1D59]">Project Name <span className="text-red-500">*</span></Label>
        <Input
          value={projectName}
          onChange={(e) => onProjectNameChange(e.target.value)}
          className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#4A1D59]">Configuration <span className="text-red-500">*</span></Label>
        <Input
          value={configuration}
          onChange={(e) => onConfigurationChange(e.target.value)}
          className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#4A1D59]">Floor <span className="text-red-500">*</span></Label>
        <Input
          value={floor}
          onChange={(e) => onFloorChange(e.target.value)}
          className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200"
        />
      </div>
    </div>

    {/* Row 2: Carpet Area & Rate */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#4A1D59]">Unit Number <span className="text-red-500">*</span></Label>
        <Input
          value={unitNumber}
          onChange={(e) => onUnitNumberChange(e.target.value)}
          className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#4A1D59]">Rera Carpet Area <span className="text-red-500">*</span></Label>
        <Input
          value={reraCarpetArea}
          onChange={(e) => onReraCarpetAreaChange(e.target.value)}
          placeholder="eg. 396"
          className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#4A1D59]">Rate per square foot (psf) <span className="text-red-500">*</span></Label>
        <Input
          value={ratePsf}
          onChange={(e) => onRatePsfChange(e.target.value)}
          placeholder="eg. 23500rs"
          className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200"
        />
      </div>
    </div>

    {/* Row 3: GST & Stamp Duty */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#4A1D59]">GST % <span className="text-red-500">*</span></Label>
        <Select value={selectedGst} onValueChange={onSelectedGstChange}>
          <SelectTrigger className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold text-xs focus:ring-purple-200 text-gray-500">
            <SelectValue placeholder="Select %" />
          </SelectTrigger>
          <SelectContent className="rounded-xl border-gray-150">
            <SelectItem value="select-gst">Select GST</SelectItem>
            <SelectItem value="1%">1%</SelectItem>
            <SelectItem value="5%">5%</SelectItem>
            <SelectItem value="12%">12%</SelectItem>
            <SelectItem value="18%">18%</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#4A1D59]">GST Amount (₹) <span className="text-red-500">*</span></Label>
        <Input
          value={getGstAmount(selectedGst)}
          readOnly
          className="h-11 rounded-xl bg-gray-100 border border-gray-200 font-bold text-gray-500 cursor-not-allowed"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#4A1D59]">Stamp Duty % <span className="text-red-500">*</span></Label>
        <Select value={selectedStamp} onValueChange={onSelectedStampChange}>
          <SelectTrigger className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold text-xs focus:ring-purple-200 text-gray-500">
            <SelectValue placeholder="Select %" />
          </SelectTrigger>
          <SelectContent className="rounded-xl border-gray-150">
            <SelectItem value="select-stamp">Select Stamp Duty</SelectItem>
            <SelectItem value="1%">1%</SelectItem>
            <SelectItem value="2%">2%</SelectItem>
            <SelectItem value="3%">3%</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#4A1D59]">Stamp Duty Amount (₹) <span className="text-red-500">*</span></Label>
        <Input
          value={getStampDutyAmount(selectedStamp)}
          readOnly
          className="h-11 rounded-xl bg-gray-100 border border-gray-200 font-bold text-gray-500 cursor-not-allowed"
        />
      </div>
    </div>

    {/* Row 4: Metro Cess & Registration */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#4A1D59]">Metro Cess % <span className="text-red-500">*</span></Label>
        <Select value={selectedMetroCess} onValueChange={onSelectedMetroCessChange}>
          <SelectTrigger className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold text-xs focus:ring-purple-200 text-gray-500">
            <SelectValue placeholder="Select %" />
          </SelectTrigger>
          <SelectContent className="rounded-xl border-gray-150">
            <SelectItem value="select-cess">Select Metro Cess</SelectItem>
            <SelectItem value="1%">1%</SelectItem>
            <SelectItem value="2%">2%</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#4A1D59]">Metro Cess Amount (₹) <span className="text-red-500">*</span></Label>
        <Input
          value={getMetroCessAmount(selectedMetroCess)}
          readOnly
          className="h-11 rounded-xl bg-gray-100 border border-gray-200 font-bold text-gray-500 cursor-not-allowed"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#4A1D59]">Registration Charges <span className="text-red-500">*</span></Label>
        <Input
          defaultValue="30,000"
          className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200"
        />
      </div>
    </div>

    {/* Row 5: Parking, Count, Other & Possession Charges */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#4A1D59]">Parking <span className="text-red-500">*</span></Label>
        <Button
          onClick={onOpenAgreement}
          className="w-full h-11 rounded-xl bg-[#613C74] hover:bg-[#4A2C59] text-white font-black text-xs transition-colors flex items-center justify-center gap-1 shadow-sm"
        >
          <Plus className="w-4 h-4" /> Add Parking
        </Button>
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#4A1D59]">Car Parking</Label>
        <div className="flex gap-1.5 h-11 items-center">
          {[0, 1, 2, 3].map(num => (
            <button
              key={num}
              type="button"
              onClick={() => onCarParkingCountChange(num)}
              className={cn(
                "flex-1 h-9 rounded-lg flex items-center justify-center font-black text-xs transition-all border",
                carParkingCount === num
                  ? "bg-[#EE2F2F] border-[#EE2F2F] text-white shadow-md shadow-red-100"
                  : "bg-slate-100/80 border-transparent text-gray-500 hover:bg-slate-200/80"
              )}
            >
              {num}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#4A1D59]">Other Charges <span className="text-red-500">*</span></Label>
        <Input
          defaultValue="0"
          className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#4A1D59]">Possession Charges <span className="text-red-500">*</span></Label>
        <Input
          defaultValue="2,20,000"
          placeholder="eg. 396"
          className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200"
        />
      </div>
    </div>

    {/* Discount Rate Accordion Block */}
    <div className="border border-[#E9DDF4] rounded-[20px] overflow-hidden bg-white shadow-sm transition-all duration-300">
      <div className="bg-[#F8F5FB] px-5 py-3.5 flex items-center justify-between border-b border-[#E9DDF4]">
        <div className="flex items-center gap-2.5 text-[#4A1D59]">
          <Tag className="w-4 h-4 text-[#4A1D59]" />
          <span className="text-xs font-black uppercase tracking-wider">Discount Rate</span>
        </div>
        <button
          type="button"
          onClick={onToggleDiscountVisible}
          className="flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-gray-600 transition-colors"
        >
          {isDiscountVisible ? (
            <>
              <EyeOff className="w-3.5 h-3.5" />
              <span>Hide</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5" />
              <span>Show</span>
            </>
          )}
        </button>
      </div>

      {isDiscountVisible && (
        <div className="p-5 space-y-5 animate-in slide-in-from-top-2 duration-200">
          <div className="space-y-2">
            <Label className="text-xs font-bold text-[#4A1D59]">Occasion Offer</Label>
            <Select value={occasionOffer} onValueChange={onOccasionOfferChange}>
              <SelectTrigger className="h-11 rounded-xl bg-white border-gray-200 font-bold text-xs focus:ring-purple-200">
                <SelectValue placeholder="Select offer" />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-gray-150">
                <SelectItem value="None">None</SelectItem>
                <SelectItem value="Monsoon Offer">Monsoon Offer</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Monsoon Offer Applied Success Badge (Image 1 style) */}
          {occasionOffer === 'Monsoon Offer' && (
            <div className="bg-[#E8F7F0] border border-[#C3F2D9] rounded-xl px-4 py-3 flex items-center gap-2 text-[#0A6C3F] font-bold text-xs shadow-xs animate-in zoom-in-95 duration-150">
              <div className="w-4 h-4 rounded-full bg-[#0A6C3F] flex items-center justify-center text-white text-[9px] font-black">✓</div>
              <span>🎉 Monsoon Offer Applied — <span className="font-black">₹50,000 off</span></span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label className="text-xs font-bold text-[#4A1D59]">Discount Rate (%)</Label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-black text-gray-400">%</span>
                <Input
                  value={discountRate}
                  onChange={(e) => onDiscountRateChange(e.target.value)}
                  className="h-11 pl-8 rounded-xl bg-white border-gray-200 font-bold focus-visible:ring-purple-200"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold text-[#4A1D59]">Discount Amount (₹)</Label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-black text-gray-400">₹</span>
                <Input
                  value={discountAmount}
                  onChange={(e) => onDiscountAmountChange(e.target.value)}
                  className="h-11 pl-8 rounded-xl bg-white border-gray-200 font-bold focus-visible:ring-purple-200"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold text-[#4A1D59]">Original Rate (₹)</Label>
              <Input
                value={originalRate}
                onChange={(e) => onOriginalRateChange(e.target.value)}
                className="h-11 rounded-xl bg-white border-gray-200 font-bold focus-visible:ring-purple-200"
              />
            </div>
          </div>

          <div className="bg-[#E8F7F0] border border-[#C3F2D9] rounded-xl px-4 py-3 flex items-center justify-between text-[#0A6C3F] font-bold text-xs shadow-xs">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-[#0A6C3F] flex items-center justify-center text-white text-[9px] font-black">✓</div>
              <span>Discount Applied: <span className="font-black">{discountRate}% — ₹ {discountAmount} off</span></span>
            </div>
            <span className="text-[10px] font-black uppercase">MRP ₹ {originalRate}</span>
          </div>
        </div>
      )}
    </div>

    {/* Payment Schedule Block */}
    <div className="border border-[#E9DDF4] rounded-[20px] overflow-hidden bg-white shadow-sm">
      <div className="bg-[#F8F5FB] px-5 py-3.5 border-b border-[#E9DDF4] flex items-center gap-2.5 text-[#4A1D59]">
        <Calendar className="w-4 h-4 text-[#4A1D59]" />
        <span className="text-xs font-black uppercase tracking-wider">Payment Schedule</span>
      </div>

      <div className="p-5 space-y-4">
        <div className="space-y-2">
          <Label className="text-xs font-bold text-[#4A1D59]">Select Payment Plan</Label>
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
                <tr className="bg-[#FBF2FF] text-[#4A1D59] text-[10px] font-black uppercase tracking-wider border-b border-[#E9DDF4]">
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
                <tr className="bg-[#FBF2FF] text-[#4A1D59] text-[10px] font-black uppercase tracking-wider border-b border-[#E9DDF4]">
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
              <span className="text-xs font-black text-[#4A1D59]">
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

    {/* Bottom Generate Button (Switches to Report/Preview View) */}
    <div className="pt-4 flex justify-center">
      <Button
        onClick={onGenerate}
        className="w-full h-14 rounded-2xl bg-[#593470] hover:bg-[#432356] text-white font-black text-sm uppercase tracking-widest transition-all active:scale-98 shadow-lg shadow-purple-100"
      >
        Generate Cost Sheet
      </Button>
    </div>
  </div>
);

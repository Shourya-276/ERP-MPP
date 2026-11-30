import React from 'react';
import { Eye, EyeOff, Tag } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface CostSheetDiscountSectionProps {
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
}

/** Discount Rate accordion block inside the Cost Sheet editor. */
export const CostSheetDiscountSection: React.FC<CostSheetDiscountSectionProps> = ({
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
}) => (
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
);

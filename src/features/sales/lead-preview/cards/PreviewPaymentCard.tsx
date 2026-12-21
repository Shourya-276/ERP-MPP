import React from 'react';
import { CreditCard, ExternalLink, ChevronDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { FieldItem } from '@/features/sales/lead-preview/LeadPreviewPrimitives';

interface PreviewPaymentCardProps {
  isOpen: boolean;
  onToggle: () => void;
  onOpenFullPage: () => void;
}

/** Payment accordion card inside LeadPreviewPanel. */
export const PreviewPaymentCard: React.FC<PreviewPaymentCardProps> = ({
  isOpen,
  onToggle,
  onOpenFullPage,
}) => (
  <div className="bg-[#FBF5FF] border border-purple-100/80 rounded-2xl overflow-hidden transition-all duration-300">
    <div
      onClick={onToggle}
      className="px-4 py-3.5 flex items-center justify-between cursor-pointer select-none hover:bg-purple-50/40 transition-colors"
    >
      <div className="flex items-center gap-3">
        <CreditCard className="w-4 h-4 text-[#60337C]" />
        <span className="text-sm font-black text-[#60337C]">Payment</span>
      </div>
      <div className="flex items-center gap-2.5">
        <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 font-bold text-[11px] px-2.5 py-0.5 rounded-full border-none">
          Pending
        </Badge>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpenFullPage();
          }}
          className="text-purple-400 hover:text-purple-700 transition-colors p-1"
          title="Open full page"
        >
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
        <ChevronDown className={cn("w-4 h-4 text-gray-500 transition-transform duration-300", isOpen && "rotate-180")} />
      </div>
    </div>

    {isOpen && (
      <div className="px-5 pb-5 pt-3 border-t border-purple-100/60 animate-in fade-in duration-200">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-3">
          <FieldItem label="Payment Status" value="Pending" />
          <FieldItem label="Total Amount" value="INR 87.78 Lacs" />
          <FieldItem label="Amount Paid" value="INR 0" />
          <FieldItem label="Balance Amount" value="INR 87.78 Lacs" />
          <FieldItem label="Payment Plan" value="Construction Linked" />
          <FieldItem label="Due Date" value="20 Jan 2026" />
        </div>
      </div>
    )}
  </div>
);

import { Eye, FileText, IndianRupee, X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';
import type { InventoryUnitCell } from '../../types/tlInventory.types';

interface TlCustomerDetailsModalProps {
  unit: InventoryUnitCell | null;
  onClose: () => void;
  onOpenCostSheet: () => void;
  onOpenLedger: () => void;
  onOpenComments: () => void;
  onOpenReceipts: () => void;
}

const TlCustomerDetailsModal = ({
  unit,
  onClose,
  onOpenCostSheet,
  onOpenLedger,
  onOpenComments,
  onOpenReceipts,
}: TlCustomerDetailsModalProps) => {
  if (!unit) return null;

  const displayName = `${unit.ownerName ?? 'Available Unit'} - ${unit.unitNo}`;

  return (
    <Dialog open={Boolean(unit)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-lg p-0 overflow-hidden rounded-2xl border-0 bg-white [&>button]:hidden">
        <div className="bg-gradient-to-r from-[#00B8A9] via-[#0EA5E9] to-[#2563EB] px-5 py-3.5 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <h3 className="text-sm font-bold">Customer Details</h3>
            <span className="px-2.5 py-0.5 rounded-full bg-[#FEF08A] text-[#1E142D] text-[11px] font-bold">
              {unit.projectLabel ?? 'Swastik Legacy'}
            </span>
          </div>
          <button
            type="button"
            aria-label="Close customer details"
            onClick={onClose}
            className="p-1 rounded-md hover:bg-white/15 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 divide-y divide-gray-100 text-xs">
          <div className="py-2.5 grid grid-cols-[120px_1fr] gap-3 items-center">
            <span className="font-semibold text-gray-600">Name</span>
            <span className="font-medium text-[#1E142D]">{displayName}</span>
          </div>
          <div className="py-2.5 grid grid-cols-[120px_1fr] gap-3 items-center">
            <span className="font-semibold text-gray-600">Mobile</span>
            <span className="font-medium text-[#1E142D]">{unit.mobile ?? '9768225563'}</span>
          </div>
          <div className="py-2.5 grid grid-cols-[120px_1fr] gap-3 items-center">
            <span className="font-semibold text-gray-600">Email</span>
            <span className="font-medium text-[#1E142D] truncate">
              {unit.email ?? 'jaiambekiranastore4@gmail.com'}
            </span>
          </div>
          <div className="py-2.5 grid grid-cols-[120px_1fr] gap-3 items-center">
            <span className="font-semibold text-gray-600">Ag. Value</span>
            <span className="font-bold text-[#1E142D]">
              {unit.agreementValue ?? '₹ 1,87,21,000'}
            </span>
          </div>
          <div className="py-2.5 grid grid-cols-[120px_1fr] gap-3 items-center">
            <span className="font-semibold text-gray-600">Cost Sheet</span>
            <div>
              <button
                type="button"
                onClick={onOpenCostSheet}
                className="h-8 px-3.5 rounded-md bg-[#059669] hover:bg-[#047857] text-white text-[11px] font-bold inline-flex items-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>COST SHEET</span>
              </button>
            </div>
          </div>
          <div className="py-2.5 grid grid-cols-[120px_1fr] gap-3 items-center">
            <span className="font-semibold text-gray-600">Ledger</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                title="View Ledger Details"
                aria-label="View Ledger Details"
                onClick={onOpenLedger}
                className="w-7 h-7 rounded-md bg-[#EA580C] hover:bg-[#C2410C] text-white flex items-center justify-center"
              >
                <Eye className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                title="View Customer Comments"
                aria-label="View Customer Comments"
                onClick={onOpenComments}
                className="w-7 h-7 rounded-md bg-[#EA580C] hover:bg-[#C2410C] text-white flex items-center justify-center"
              >
                <Eye className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <div className="py-2.5 grid grid-cols-[120px_1fr] gap-3 items-center">
            <span className="font-semibold text-gray-600">Payment Receipts</span>
            <div>
              <button
                type="button"
                onClick={onOpenReceipts}
                className="h-8 px-4 rounded-md bg-[#60337C] hover:bg-[#4D2666] text-white text-[11px] font-bold inline-flex items-center gap-1.5"
              >
                <IndianRupee className="w-3.5 h-3.5" />
                <span>Receipts</span>
              </button>
            </div>
          </div>
        </div>

        <div className="px-5 pb-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-8 px-5 rounded-lg border border-gray-200 hover:bg-gray-50 text-xs font-semibold text-gray-700"
          >
            Close
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TlCustomerDetailsModal;

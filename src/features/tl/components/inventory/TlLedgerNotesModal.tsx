import { FileText, X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';
import type { LedgerTransactionRow } from '../../types/tlInventory.types';

interface TlLedgerNotesModalProps {
  row: LedgerTransactionRow | null;
  onClose: () => void;
}

const TlLedgerNotesModal = ({ row, onClose }: TlLedgerNotesModalProps) => {
  if (!row) return null;

  return (
    <Dialog open={Boolean(row)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-lg p-0 overflow-hidden rounded-2xl bg-white [&>button]:hidden">
        <div className="bg-[#FAF5FC] px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-[#1E142D]">
            <FileText className="w-4 h-4 text-[#60337C]" />
            <span>Notes</span>
          </div>
          <button
            type="button"
            aria-label="Close notes"
            onClick={onClose}
            className="p-1 text-gray-500 hover:text-gray-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-3 text-xs">
          <div className="grid grid-cols-[120px_1fr] gap-2 pb-2 border-b border-gray-100">
            <span className="text-gray-500 font-medium">Ledger</span>
            <span className="font-semibold text-[#1E142D]">{row.particulars}</span>
          </div>
          <div className="grid grid-cols-[120px_1fr] gap-2 pb-2 border-b border-gray-100">
            <span className="text-gray-500 font-medium">Company</span>
            <span className="font-semibold text-[#1E142D]">{row.company}</span>
          </div>

          <div className="space-y-2 pb-2 border-b border-gray-100">
            <p className="text-gray-500 font-medium">Ins. Details</p>
            <div className="rounded-xl border border-gray-200 overflow-hidden divide-y divide-gray-200">
              {[
                ['Instrument Type', row.instrumentType],
                ['Instrument No.', row.instrumentNo],
                ['Instrument Date', row.instrumentDate],
              ].map(([label, val]) => (
                <div key={label} className="grid grid-cols-[150px_1fr]">
                  <span className="bg-[#FFFCE8] px-3 py-2 font-medium text-gray-700 border-r border-gray-200">
                    {label}
                  </span>
                  <span className="px-3 py-2 text-[#1E142D] font-semibold">{val}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-[120px_1fr] gap-2 pb-2 border-b border-gray-100">
            <span className="text-gray-500 font-medium">Notes</span>
            <span className="text-[#1E142D] leading-relaxed">{row.notes}</span>
          </div>
          <div className="grid grid-cols-[120px_1fr] gap-2 pb-2 border-b border-gray-100">
            <span className="text-gray-500 font-medium">Particulars</span>
            <span className="text-[#1E142D] font-medium">SALE - DIVINE CHS</span>
          </div>
          <div className="grid grid-cols-[120px_1fr] gap-2">
            <span className="text-gray-500 font-medium">Added By</span>
            <span className="text-[#1E142D] font-medium">{row.addedBy}</span>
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

export default TlLedgerNotesModal;

import { Printer } from 'lucide-react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { INITIAL_PAYMENT_RECEIPTS } from '../../constants/tlInventory.constants';
import type { InventoryUnitCell } from '../../types/tlInventory.types';

interface TlPaymentReceiptsModalProps {
  isOpen: boolean;
  onClose: () => void;
  unit: InventoryUnitCell | null;
}

const TlPaymentReceiptsModal = ({
  isOpen,
  onClose,
  unit,
}: TlPaymentReceiptsModalProps) => {
  const clientLabel = `${unit?.ownerName ?? 'Mrs. Durgadevi Jaiswal'}: ${unit?.unitNo ?? 'A-1301'}`;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto p-6 rounded-2xl bg-white">
        <DialogHeader>
          <DialogTitle className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#1E142D]">
            <span>Client Payment:</span>
            <span className="px-2.5 py-0.5 rounded-md bg-[#FF7043] text-white text-xs font-bold">
              {clientLabel}
            </span>
          </DialogTitle>
        </DialogHeader>

        <div className="overflow-x-auto rounded-xl border border-gray-100 mt-2">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#FDF8FC] border-b border-gray-100 font-bold text-[#4A1D59]">
                <th className="py-2.5 px-4">Sr. no</th>
                <th className="py-2.5 px-4">Voucher Date</th>
                <th className="py-2.5 px-4">Credit</th>
                <th className="py-2.5 px-4">Receipt</th>
                <th className="py-2.5 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {INITIAL_PAYMENT_RECEIPTS.map((row) => (
                <tr key={row.id} className="hover:bg-[#FAF7FD]/60">
                  <td className="py-2.5 px-4 text-gray-700 font-medium">{row.srNo}</td>
                  <td className="py-2.5 px-4 text-gray-700">{row.voucherDate}</td>
                  <td className="py-2.5 px-4 text-[#1E142D] font-semibold">{row.credit}</td>
                  <td className="py-2.5 px-4 text-gray-700">{row.receipt}</td>
                  <td className="py-2.5 px-4 text-center">
                    <button
                      type="button"
                      aria-label={`Open receipt ${row.srNo}`}
                      onClick={() =>
                        toast.success(`Opened ${row.receipt} receipt dated ${row.voucherDate}.`)
                      }
                      className="p-1.5 rounded-md hover:bg-purple-50 text-[#4A1D59]"
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TlPaymentReceiptsModal;

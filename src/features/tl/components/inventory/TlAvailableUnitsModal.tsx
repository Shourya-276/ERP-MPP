import { Home } from 'lucide-react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { UNIT_SUMMARY_GROUPS } from '../../constants/tlInventory.constants';

interface TlAvailableUnitsModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectTitle: string;
}

const TlAvailableUnitsModal = ({
  isOpen,
  onClose,
  projectTitle,
}: TlAvailableUnitsModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-6 rounded-2xl bg-white">
        <DialogHeader className="pb-2">
          <DialogTitle className="flex items-center gap-2.5 text-base font-bold text-[#1E142D]">
            <span>Available Units</span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#E0EEFF] text-[#1D4ED8] text-[11px] font-semibold">
              {projectTitle} - Main
            </span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {UNIT_SUMMARY_GROUPS.map((group) => (
              <div
                key={group.id}
                className="rounded-xl border border-gray-100 bg-white p-4 shadow-2xs space-y-2.5"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-[#1E142D]">
                  <span className={cn('px-2.5 py-0.5 rounded-full text-[11px] font-bold', group.pillClass)}>
                    {group.label}
                  </span>
                  <span>
                    : {group.totalCount} [{group.areaCode}]
                  </span>
                </div>

                <div className="space-y-1 text-xs text-gray-600">
                  {[
                    ['Blocked', group.blocked],
                    ['Soc. Blocked', group.socBlocked],
                    ['Zero Pmt', group.zeroPmt],
                    ['Under Process', group.underProcess],
                    ['Unregistered Sold', group.unregisteredSold],
                    ['Registered Sold', group.registeredSold],
                    ['Unsold', group.unsold],
                  ].map(([label, val]) => (
                    <div key={String(label)} className="flex items-center justify-between">
                      <span>{label}</span>
                      <span className="font-semibold text-[#1E142D]">: {val}</span>
                    </div>
                  ))}
                </div>

                <div className="h-1 w-full rounded-full" style={{ backgroundColor: group.barColor }} />
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50/40 p-4 space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold">
                SUMMARY
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[11px] font-bold">
                UNSOLD
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <p className="font-semibold text-gray-700">Blocked</p>
                <p className="text-sm font-bold text-[#1E142D]">: 0</p>
                <p className="text-[10px] text-gray-400">(Blocked : No cost-sheet)</p>
              </div>
              <div>
                <p className="font-semibold text-gray-700">0 Pmt Rcvd</p>
                <p className="text-sm font-bold text-[#1E142D]">: 1</p>
                <p className="text-[10px] text-gray-400">(0 payment received unit)</p>
              </div>
              <div>
                <p className="font-semibold text-gray-700">Society Blocked</p>
                <p className="text-sm font-bold text-[#1E142D]">: 0</p>
                <p className="text-[10px] text-gray-400">(Blocked for society)</p>
              </div>
              <div>
                <p className="font-semibold text-gray-700">Unsold</p>
                <p className="text-sm font-bold text-[#1E142D]">: 0</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-gray-100 text-xs">
              <div>
                <p className="font-semibold text-gray-700">Under Process</p>
                <p className="text-sm font-bold text-[#1E142D]">: 15</p>
              </div>
              <div>
                <p className="font-semibold text-gray-700">Unregistered Sold</p>
                <p className="text-sm font-bold text-[#1E142D]">: 15</p>
              </div>
              <div>
                <p className="font-semibold text-gray-700">Registered Sold</p>
                <p className="text-sm font-bold text-[#1E142D]">: 242</p>
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-gray-600">Total Units : 273</p>
              <div className="flex items-center gap-2">
                <div className="h-1.5 flex-1 rounded-full bg-[#4A1D59]" />
                <Home className="w-3.5 h-3.5 text-gray-500 shrink-0" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-4 rounded-lg bg-gray-100 hover:bg-gray-200 text-xs font-semibold text-gray-700"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                toast.success('Inventory summary changes saved.');
                onClose();
              }}
              className="h-9 px-4 rounded-lg bg-[#60337C] hover:bg-[#4D2666] text-white text-xs font-semibold"
            >
              Save Changes
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TlAvailableUnitsModal;

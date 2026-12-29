import { ArrowLeft, Check, ChevronDown, Save } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { PARKING_TYPE_OPTIONS } from '../../constants/tlCostSheet.constants';

interface TlAgreementValueDialogProps {
  isOpen: boolean;
  onClose: () => void;
  baseAgValue: string;
  onBaseAgValueChange: (val: string) => void;
  agWithCar: string;
  onAgWithCarChange: (val: string) => void;
  parkingType: string;
  onParkingTypeChange: (val: string) => void;
  showParkingCostSheet: string;
  onShowParkingCostSheetChange: (val: string) => void;
}

const TlAgreementValueDialog = ({
  isOpen,
  onClose,
  baseAgValue,
  onBaseAgValueChange,
  agWithCar,
  onAgWithCarChange,
  parkingType,
  onParkingTypeChange,
  showParkingCostSheet,
  onShowParkingCostSheetChange,
}: TlAgreementValueDialogProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-[440px] p-6 sm:p-7 rounded-2xl bg-white border-0 shadow-2xl [&>button]:hidden">
        <div className="space-y-5">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              aria-label="Back to cost sheet"
              onClick={onClose}
              className="w-7 h-7 rounded-full border border-[#60337C]/30 flex items-center justify-center text-[#60337C] hover:bg-purple-50"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <DialogTitle className="text-base font-bold text-[#1E142D]">
              Agreement Value
            </DialogTitle>
          </div>

          <div className="space-y-3.5 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-[#60337C] block">
                Base Ag. Value <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={baseAgValue}
                onChange={(e) => onBaseAgValueChange(e.target.value)}
                placeholder="eg.15956500"
                className="w-full h-10 px-3 rounded-lg bg-[#F8FAFC] border border-gray-100 text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-[#60337C] block">
                Ag. with Car <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={agWithCar}
                onChange={(e) => onAgWithCarChange(e.target.value)}
                placeholder="eg.15956500"
                className="w-full h-10 px-3 rounded-lg bg-[#F8FAFC] border border-gray-100 text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-[#60337C] block">
                Parking Type <span className="text-red-500">*</span>
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    className="w-full h-10 px-3 rounded-lg bg-[#F8FAFC] border border-gray-100 text-xs text-gray-600 flex items-center justify-between"
                  >
                    <span>{parkingType || 'Select Parking'}</span>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </button>
                </PopoverTrigger>
                <PopoverContent align="start" className="w-56 p-2.5 rounded-2xl bg-white shadow-xl border border-gray-100 space-y-1">
                  {PARKING_TYPE_OPTIONS.map((opt) => {
                    const active = (parkingType || 'Select Parking') === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => onParkingTypeChange(opt === 'Select Parking' ? '' : opt)}
                        className="w-full px-2 py-1.5 rounded-lg hover:bg-[#FAF7FD] flex items-center gap-2 text-left text-xs text-gray-700"
                      >
                        <span
                          className={cn(
                            'w-4 h-4 rounded border flex items-center justify-center shrink-0',
                            active ? 'bg-[#4E2866] border-[#4E2866] text-white' : 'border-gray-300 bg-white'
                          )}
                        >
                          {active && <Check className="w-3 h-3 stroke-[3]" />}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-[#60337C] block">
                Show Parking With Cost Sheet <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={showParkingCostSheet}
                onChange={(e) => onShowParkingCostSheetChange(e.target.value)}
                placeholder="1,45,50,000"
                className="w-full h-10 px-3 rounded-lg bg-[#F8FAFC] border border-gray-100 text-xs font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-200"
              />
            </div>
          </div>

          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={onClose}
              className="h-10 px-7 rounded-lg bg-[#60337C] hover:bg-[#4D2666] text-white text-xs font-semibold inline-flex items-center gap-2 shadow-xs"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save and Close</span>
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TlAgreementValueDialog;

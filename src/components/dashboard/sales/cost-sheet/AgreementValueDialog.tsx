import React from 'react';
import { Save, ArrowLeft } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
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

interface AgreementValueDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  baseAgValue: string;
  onBaseAgValueChange: (value: string) => void;
  agWithCar: string;
  onAgWithCarChange: (value: string) => void;
  parkingType: string;
  onParkingTypeChange: (value: string) => void;
  showParkingCostSheet: string;
  onShowParkingCostSheetChange: (value: string) => void;
}

/** Modal 2: Agreement Value and Parking options dialog. */
export const AgreementValueDialog: React.FC<AgreementValueDialogProps> = ({
  isOpen,
  onOpenChange,
  baseAgValue,
  onBaseAgValueChange,
  agWithCar,
  onAgWithCarChange,
  parkingType,
  onParkingTypeChange,
  showParkingCostSheet,
  onShowParkingCostSheetChange,
}) => (
  <Dialog open={isOpen} onOpenChange={onOpenChange}>
    <DialogContent className="max-w-[480px] p-8 border-none bg-white shadow-2xl rounded-[32px] overflow-hidden">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onOpenChange(false)}
            className="w-9 h-9 rounded-full bg-slate-50 flex items-center justify-center text-[#4A1D59] hover:bg-slate-100 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <DialogTitle className="text-xl font-black text-[#371D45] tracking-tight">
            Agreement Value
          </DialogTitle>
        </div>

        <div className="space-y-5">
          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-[#4A1D59]">Base Ag. Value <span className="text-red-500">*</span></Label>
            <Input
              value={baseAgValue}
              onChange={(e) => onBaseAgValueChange(e.target.value)}
              placeholder="eg.15956500"
              className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold placeholder:text-gray-300 focus-visible:ring-purple-200"
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-[#4A1D59]">Ag. with Car <span className="text-red-500">*</span></Label>
            <Input
              value={agWithCar}
              onChange={(e) => onAgWithCarChange(e.target.value)}
              placeholder="eg.15956500"
              className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold placeholder:text-gray-300 focus-visible:ring-purple-200"
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-[#4A1D59]">Parking Type <span className="text-red-500">*</span></Label>
            <Select value={parkingType} onValueChange={onParkingTypeChange}>
              <SelectTrigger className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold text-xs focus:ring-purple-200 text-gray-500">
                <SelectValue placeholder="Select Parking" />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-gray-150">
                <SelectItem value="select-parking">Select Parking</SelectItem>
                <SelectItem value="Premium">Premium</SelectItem>
                <SelectItem value="Regular">Regular</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-[#4A1D59]">Show Parking With Cost Sheet <span className="text-red-500">*</span></Label>
            <Input
              value={showParkingCostSheet}
              onChange={(e) => onShowParkingCostSheetChange(e.target.value)}
              className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200"
            />
          </div>
        </div>

        <div className="flex justify-center pt-2">
          <Button
            onClick={() => onOpenChange(false)}
            className="w-full h-12 rounded-2xl bg-[#593470] hover:bg-[#432356] text-white font-black text-xs uppercase tracking-widest shadow-xl shadow-purple-100 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" /> Save and Close
          </Button>
        </div>
      </div>
      <DialogDescription className="sr-only">Set agreement value and choose parking options</DialogDescription>
    </DialogContent>
  </Dialog>
);

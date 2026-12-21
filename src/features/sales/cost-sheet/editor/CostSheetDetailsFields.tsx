import React from 'react';
import { Plus } from 'lucide-react';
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
} from '@/features/sales/cost-sheet/costSheetHelpers';

interface CostSheetDetailsFieldsProps {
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
}

/** Rows 1–5 of the Cost Sheet editor form (client/unit specs, taxes, parking, charges). */
export const CostSheetDetailsFields: React.FC<CostSheetDetailsFieldsProps> = ({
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
}) => (
  <>
    {/* Row 1: Client & Project Info */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#60337C]">Client Name <span className="text-red-500">*</span></Label>
        <Input
          value={clientName}
          onChange={(e) => onClientNameChange(e.target.value)}
          className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#60337C]">Project Name <span className="text-red-500">*</span></Label>
        <Input
          value={projectName}
          onChange={(e) => onProjectNameChange(e.target.value)}
          className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#60337C]">Configuration <span className="text-red-500">*</span></Label>
        <Input
          value={configuration}
          onChange={(e) => onConfigurationChange(e.target.value)}
          className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#60337C]">Floor <span className="text-red-500">*</span></Label>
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
        <Label className="text-xs font-bold text-[#60337C]">Unit Number <span className="text-red-500">*</span></Label>
        <Input
          value={unitNumber}
          onChange={(e) => onUnitNumberChange(e.target.value)}
          className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#60337C]">Rera Carpet Area <span className="text-red-500">*</span></Label>
        <Input
          value={reraCarpetArea}
          onChange={(e) => onReraCarpetAreaChange(e.target.value)}
          placeholder="eg. 396"
          className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#60337C]">Rate per square foot (psf) <span className="text-red-500">*</span></Label>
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
        <Label className="text-xs font-bold text-[#60337C]">GST % <span className="text-red-500">*</span></Label>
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
        <Label className="text-xs font-bold text-[#60337C]">GST Amount (₹) <span className="text-red-500">*</span></Label>
        <Input
          value={getGstAmount(selectedGst)}
          readOnly
          className="h-11 rounded-xl bg-gray-100 border border-gray-200 font-bold text-gray-500 cursor-not-allowed"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#60337C]">Stamp Duty % <span className="text-red-500">*</span></Label>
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
        <Label className="text-xs font-bold text-[#60337C]">Stamp Duty Amount (₹) <span className="text-red-500">*</span></Label>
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
        <Label className="text-xs font-bold text-[#60337C]">Metro Cess % <span className="text-red-500">*</span></Label>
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
        <Label className="text-xs font-bold text-[#60337C]">Metro Cess Amount (₹) <span className="text-red-500">*</span></Label>
        <Input
          value={getMetroCessAmount(selectedMetroCess)}
          readOnly
          className="h-11 rounded-xl bg-gray-100 border border-gray-200 font-bold text-gray-500 cursor-not-allowed"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#60337C]">Registration Charges <span className="text-red-500">*</span></Label>
        <Input
          defaultValue="30,000"
          className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200"
        />
      </div>
    </div>

    {/* Row 5: Parking, Count, Other & Possession Charges */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#60337C]">Parking <span className="text-red-500">*</span></Label>
        <Button
          onClick={onOpenAgreement}
          className="w-full h-11 rounded-xl bg-[#613C74] hover:bg-[#4A2C59] text-white font-black text-xs transition-colors flex items-center justify-center gap-1 shadow-sm"
        >
          <Plus className="w-4 h-4" /> Add Parking
        </Button>
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#60337C]">Car Parking</Label>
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
        <Label className="text-xs font-bold text-[#60337C]">Other Charges <span className="text-red-500">*</span></Label>
        <Input
          defaultValue="0"
          className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-bold text-[#60337C]">Possession Charges <span className="text-red-500">*</span></Label>
        <Input
          defaultValue="2,20,000"
          placeholder="eg. 396"
          className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200"
        />
      </div>
    </div>
  </>
);

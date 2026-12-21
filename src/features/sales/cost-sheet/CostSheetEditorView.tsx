import React from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CostSheetDetailsFields } from '@/features/sales/cost-sheet/editor/CostSheetDetailsFields';
import { CostSheetDiscountSection } from '@/features/sales/cost-sheet/editor/CostSheetDiscountSection';
import { CostSheetPaymentScheduleSection } from '@/features/sales/cost-sheet/editor/CostSheetPaymentScheduleSection';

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
        className="flex items-center gap-2 px-4 py-2 bg-[#F6EEFD] border border-[#E9D9F8] rounded-full text-xs font-black text-[#60337C] cursor-pointer shadow-sm hover:bg-[#ebd9fc] transition-colors"
      >
        <span>Cost Sheet 3 — Current</span>
        <span className="bg-[#FFF6D8] border border-[#FFE7A5] text-[#C45E12] text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
          Pending
        </span>
        <ChevronDown className="w-3.5 h-3.5" />
      </div>

      <div className="text-sm font-black text-[#60337C]">
        Date: <span className="text-gray-500 font-bold">12-01-2026</span>
      </div>
    </div>

    <CostSheetDetailsFields
      clientName={clientName}
      onClientNameChange={onClientNameChange}
      projectName={projectName}
      onProjectNameChange={onProjectNameChange}
      configuration={configuration}
      onConfigurationChange={onConfigurationChange}
      floor={floor}
      onFloorChange={onFloorChange}
      unitNumber={unitNumber}
      onUnitNumberChange={onUnitNumberChange}
      reraCarpetArea={reraCarpetArea}
      onReraCarpetAreaChange={onReraCarpetAreaChange}
      ratePsf={ratePsf}
      onRatePsfChange={onRatePsfChange}
      selectedGst={selectedGst}
      onSelectedGstChange={onSelectedGstChange}
      selectedStamp={selectedStamp}
      onSelectedStampChange={onSelectedStampChange}
      selectedMetroCess={selectedMetroCess}
      onSelectedMetroCessChange={onSelectedMetroCessChange}
      onOpenAgreement={onOpenAgreement}
      carParkingCount={carParkingCount}
      onCarParkingCountChange={onCarParkingCountChange}
    />

    {/* Discount Rate Accordion Block */}
    <CostSheetDiscountSection
      isDiscountVisible={isDiscountVisible}
      onToggleDiscountVisible={onToggleDiscountVisible}
      occasionOffer={occasionOffer}
      onOccasionOfferChange={onOccasionOfferChange}
      discountRate={discountRate}
      onDiscountRateChange={onDiscountRateChange}
      discountAmount={discountAmount}
      onDiscountAmountChange={onDiscountAmountChange}
      originalRate={originalRate}
      onOriginalRateChange={onOriginalRateChange}
    />

    {/* Payment Schedule Block */}
    <CostSheetPaymentScheduleSection
      paymentPlan={paymentPlan}
      onPaymentPlanChange={onPaymentPlanChange}
      customRows={customRows}
      onUpdateCustomRow={onUpdateCustomRow}
      onAddCustomRow={onAddCustomRow}
      totalCustomPercentage={totalCustomPercentage}
    />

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

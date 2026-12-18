import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';
import { type CostSheetFormProps } from '@/features/sales/cost-sheet/costSheetHelpers';
import { CostSheetHeader } from '@/features/sales/cost-sheet/CostSheetHeader';
import { CostSheetEditorView } from '@/features/sales/cost-sheet/CostSheetEditorView';
import { CostSheetReportView } from '@/features/sales/cost-sheet/CostSheetReportView';
import { CostSheetHistorySheet } from '@/features/sales/cost-sheet/CostSheetHistorySheet';
import { AgreementValueDialog } from '@/features/sales/cost-sheet/AgreementValueDialog';

const CostSheetForm: React.FC<CostSheetFormProps> = ({ isOpen, onClose, lead }) => {
  // Main states
  const [selectedGst, setSelectedGst] = useState('5%');
  const [selectedStamp, setSelectedStamp] = useState('2%');
  const [selectedMetroCess, setSelectedMetroCess] = useState('1%');
  const [carParkingCount, setCarParkingCount] = useState(2);
  const [isDiscountVisible, setIsDiscountVisible] = useState(true);
  const [paymentPlan, setPaymentPlan] = useState('20-80 Scheme');

  // Share menu state
  const [isShareMenuOpen, setIsShareMenuOpen] = useState(false);

  // Custom Payment Plan state
  const [customRows, setCustomRows] = useState([{ milestone: '', percentage: '' }]);

  // Occasion Offer states
  const [occasionOffer, setOccasionOffer] = useState('None');
  const [discountRate, setDiscountRate] = useState('3.5');
  const [discountAmount, setDiscountAmount] = useState('4,70,750');
  const [originalRate, setOriginalRate] = useState('1,39,90,000');

  // Navigation state (Form view vs Report view)
  const [isGenerated, setIsGenerated] = useState(false);

  // History sidebar state
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Parking Form states (Modal 2)
  const [isAgreementOpen, setIsAgreementOpen] = useState(false);
  const [baseAgValue, setBaseAgValue] = useState('');
  const [agWithCar, setAgWithCar] = useState('');
  const [parkingType, setParkingType] = useState('Regular');
  const [showParkingCostSheet, setShowParkingCostSheet] = useState('1,45,50,000');

  // Input states
  const [clientName, setClientName] = useState(lead?.name || 'Shruti Patil');
  const [projectName, setProjectName] = useState('Swastik Legacy');
  const [configuration, setConfiguration] = useState('1 BHK');
  const [floor, setFloor] = useState('8 th');
  const [unitNumber, setUnitNumber] = useState('A-1201');
  const [reraCarpetArea, setReraCarpetArea] = useState('396');
  const [ratePsf, setRatePsf] = useState('23500');

  // Occasion offer changes
  const handleOccasionOfferChange = (value: string) => {
    setOccasionOffer(value);
    if (value === 'Monsoon Offer') {
      setDiscountRate('24');
      setDiscountAmount('22,33,440');
      setOriginalRate('93,06,000');
    } else {
      setDiscountRate('3.5');
      setDiscountAmount('4,70,750');
      setOriginalRate('1,39,90,000');
    }
  };

  const updateCustomRow = (index: number, field: 'milestone' | 'percentage', value: string) => {
    setCustomRows(prev => prev.map((row, i) => i === index ? { ...row, [field]: value } : row));
  };

  const totalCustomPercentage = customRows.reduce((sum, row) => sum + (parseFloat(row.percentage) || 0), 0);

  const handleCloseDialog = () => {
    setIsGenerated(false);
    onClose();
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={handleCloseDialog}>
        <DialogContent className="max-w-[1050px] p-0 border-none bg-white shadow-2xl rounded-[32px] overflow-hidden max-h-[92vh] flex flex-col animate-in zoom-in-95 duration-200 [&>button.absolute]:hidden">
          
          {/* Header (Shared style for both views) */}
          <CostSheetHeader
            isGenerated={isGenerated}
            onBackToEdit={() => setIsGenerated(false)}
            onClose={handleCloseDialog}
          />

          {/* VIEW 1: Interactive Cost Sheet Form */}
          {!isGenerated ? (
            <CostSheetEditorView
              onOpenHistory={() => setIsHistoryOpen(true)}
              clientName={clientName}
              onClientNameChange={setClientName}
              projectName={projectName}
              onProjectNameChange={setProjectName}
              configuration={configuration}
              onConfigurationChange={setConfiguration}
              floor={floor}
              onFloorChange={setFloor}
              unitNumber={unitNumber}
              onUnitNumberChange={setUnitNumber}
              reraCarpetArea={reraCarpetArea}
              onReraCarpetAreaChange={setReraCarpetArea}
              ratePsf={ratePsf}
              onRatePsfChange={setRatePsf}
              selectedGst={selectedGst}
              onSelectedGstChange={setSelectedGst}
              selectedStamp={selectedStamp}
              onSelectedStampChange={setSelectedStamp}
              selectedMetroCess={selectedMetroCess}
              onSelectedMetroCessChange={setSelectedMetroCess}
              onOpenAgreement={() => setIsAgreementOpen(true)}
              carParkingCount={carParkingCount}
              onCarParkingCountChange={setCarParkingCount}
              isDiscountVisible={isDiscountVisible}
              onToggleDiscountVisible={() => setIsDiscountVisible(!isDiscountVisible)}
              occasionOffer={occasionOffer}
              onOccasionOfferChange={handleOccasionOfferChange}
              discountRate={discountRate}
              onDiscountRateChange={setDiscountRate}
              discountAmount={discountAmount}
              onDiscountAmountChange={setDiscountAmount}
              originalRate={originalRate}
              onOriginalRateChange={setOriginalRate}
              paymentPlan={paymentPlan}
              onPaymentPlanChange={setPaymentPlan}
              customRows={customRows}
              onUpdateCustomRow={updateCustomRow}
              onAddCustomRow={() => setCustomRows(prev => [...prev, { milestone: '', percentage: '' }])}
              totalCustomPercentage={totalCustomPercentage}
              onGenerate={() => setIsGenerated(true)}
            />
          ) : (
            /* VIEW 2: Premium Generated Cost Sheet Report (Image 2 style) */
            <CostSheetReportView
              onOpenHistory={() => setIsHistoryOpen(true)}
              clientName={clientName}
              projectName={projectName}
              configuration={configuration}
              floor={floor}
              unitNumber={unitNumber}
              reraCarpetArea={reraCarpetArea}
              ratePsf={ratePsf}
              onCloseDialog={handleCloseDialog}
              isShareMenuOpen={isShareMenuOpen}
              onToggleShareMenu={() => setIsShareMenuOpen(!isShareMenuOpen)}
              onCloseShareMenu={() => setIsShareMenuOpen(false)}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* VIEW 3: Sliding Cost Sheet History Sidebar (Sheet) */}
      <CostSheetHistorySheet
        isOpen={isHistoryOpen}
        onOpenChange={setIsHistoryOpen}
        clientName={clientName}
        projectName={projectName}
        unitNumber={unitNumber}
        configuration={configuration}
        floor={floor}
        onCreateNewVersion={() => {
          setIsHistoryOpen(false);
          setIsGenerated(false);
        }}
      />

      {/* Modal 2: Agreement Value Dialog */}
      <AgreementValueDialog
        isOpen={isAgreementOpen}
        onOpenChange={setIsAgreementOpen}
        baseAgValue={baseAgValue}
        onBaseAgValueChange={setBaseAgValue}
        agWithCar={agWithCar}
        onAgWithCarChange={setAgWithCar}
        parkingType={parkingType}
        onParkingTypeChange={setParkingType}
        showParkingCostSheet={showParkingCostSheet}
        onShowParkingCostSheetChange={setShowParkingCostSheet}
      />
    </>
  );
};

export default CostSheetForm;

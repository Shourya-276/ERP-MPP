import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import {
  INITIAL_OTHER_CHARGES,
  INITIAL_PAYMENT_TERMS,
  parseNumericValue,
  type CostSheetChargeRow,
  type CostSheetPaymentRow,
} from '../../constants/tlCostSheet.constants';
import TlAgreementValueDialog from './TlAgreementValueDialog';
import TlCostSheetFormFields from './TlCostSheetFormFields';
import TlCostSheetTables from './TlCostSheetTables';

interface TlCostSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  lead?: { id?: string; name?: string; [key: string]: unknown } | null;
}

const TlCostSheetModal = ({ isOpen, onClose, lead }: TlCostSheetModalProps) => {
  const [clientNames, setClientNames] = useState<string[]>([lead?.name || 'Shruti Patil']);
  const [projectName, setProjectName] = useState('Swastik Legacy');
  const [configuration, setConfiguration] = useState('1 BHK');
  const [floor, setFloor] = useState('8 th');
  const [unitNumber, setUnitNumber] = useState('');
  const [carpetArea, setCarpetArea] = useState('');
  const [ratePsf, setRatePsf] = useState('');
  const [gstRate, setGstRate] = useState('');
  const [stampDutyRate, setStampDutyRate] = useState('');
  const [metroCess, setMetroCess] = useState('1%');
  const [carParkingCount, setCarParkingCount] = useState(2);
  const [regCharges, setRegCharges] = useState('');
  const [miscCharges, setMiscCharges] = useState('');
  const [saleValue, setSaleValue] = useState('1,34,50,000');

  const [isAgreementOpen, setIsAgreementOpen] = useState(false);
  const [baseAgValue, setBaseAgValue] = useState('');
  const [agWithCar, setAgWithCar] = useState('');
  const [parkingType, setParkingType] = useState('');
  const [showParkingCostSheet, setShowParkingCostSheet] = useState('1,45,50,000');

  const [otherCharges, setOtherCharges] = useState<CostSheetChargeRow[]>(INITIAL_OTHER_CHARGES);
  const [paymentTerms, setPaymentTerms] = useState<CostSheetPaymentRow[]>(INITIAL_PAYMENT_TERMS);
  const [clientSignature, setClientSignature] = useState('');
  const [managerSignature, setManagerSignature] = useState('');

  useEffect(() => {
    if (lead?.name) setClientNames([lead.name]);
    if (lead?.id) setUnitNumber(String(lead.id));
  }, [lead]);

  const totalA = parseNumericValue(saleValue) || 13450000;
  const totalB = otherCharges.reduce((sum, item) => sum + parseNumericValue(item.amount), 0);
  const grandTotal = totalA + totalB;

  const handleSave = () => {
    toast.success(`Cost sheet saved for ${clientNames[0] || 'client'}.`);
    onClose();
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="max-w-4xl p-0 border-0 bg-white rounded-2xl overflow-hidden max-h-[92vh] flex flex-col [&>button]:hidden">
          <div className="bg-[#412B63] px-6 py-4 flex items-center justify-between relative shrink-0">
            <div className="bg-white rounded-xl px-3 py-1.5 shadow-sm flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-sky-50 flex items-center justify-center text-[#1E75BB] font-black text-xs">
                SG
              </div>
              <div className="leading-none text-[#0f2a4a]">
                <p className="text-[10px] font-black tracking-tight">SWASTIK</p>
                <p className="text-[7px] font-bold text-slate-500 uppercase">Group</p>
              </div>
            </div>

            <DialogTitle className="text-xl font-black text-white tracking-[0.2em] uppercase">
              COST SHEET
            </DialogTitle>

            <button
              type="button"
              aria-label="Close cost sheet"
              onClick={onClose}
              className="w-8 h-8 rounded-full hover:bg-white/15 text-white flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
            <DialogDescription className="sr-only">TL Cost Sheet Form</DialogDescription>
          </div>

          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
            <div className="flex justify-end text-xs font-semibold">
              <span className="text-[#60337C] mr-1.5">Date:</span>
              <span className="text-gray-500">12-01-2026</span>
            </div>

            <TlCostSheetFormFields
              clientNames={clientNames}
              onChangeClientName={(i, val) => setClientNames((prev) => prev.map((c, idx) => (idx === i ? val : c)))}
              onAddClientName={() => setClientNames((prev) => [...prev, ''])}
              projectName={projectName}
              onProjectNameChange={setProjectName}
              configuration={configuration}
              onConfigurationChange={setConfiguration}
              floor={floor}
              onFloorChange={setFloor}
              unitNumber={unitNumber}
              onUnitNumberChange={setUnitNumber}
              carpetArea={carpetArea}
              onCarpetAreaChange={setCarpetArea}
              ratePsf={ratePsf}
              onRatePsfChange={setRatePsf}
              gstRate={gstRate}
              onGstRateChange={setGstRate}
              stampDutyRate={stampDutyRate}
              onStampDutyRateChange={setStampDutyRate}
              metroCess={metroCess}
              onMetroCessChange={setMetroCess}
              carParkingCount={carParkingCount}
              onCarParkingCountChange={setCarParkingCount}
              onOpenParkingDialog={() => setIsAgreementOpen(true)}
              regCharges={regCharges}
              onRegChargesChange={setRegCharges}
              miscCharges={miscCharges}
              onMiscChargesChange={setMiscCharges}
              saleValue={saleValue}
              onSaleValueChange={setSaleValue}
            />

            <TlCostSheetTables
              totalA={totalA}
              otherCharges={otherCharges}
              onChangeChargeAmount={(id, amount) => setOtherCharges((prev) => prev.map((r) => (r.id === id ? { ...r, amount } : r)))}
              onRemoveCharge={(id) => setOtherCharges((prev) => prev.filter((r) => r.id !== id))}
              totalB={totalB}
              grandTotal={grandTotal}
              paymentTerms={paymentTerms}
              onChangePaymentTerm={(id, term) => setPaymentTerms((prev) => prev.map((r) => (r.id === id ? { ...r, term } : r)))}
              onAddPaymentTerm={() => setPaymentTerms((prev) => [...prev, { id: `PT-${Date.now()}`, term: '' }])}
              onRemovePaymentTerm={(id) => setPaymentTerms((prev) => prev.filter((r) => r.id !== id))}
              clientSignature={clientSignature}
              onClientSignatureChange={setClientSignature}
              managerSignature={managerSignature}
              onManagerSignatureChange={setManagerSignature}
              onSave={handleSave}
            />
          </div>
        </DialogContent>
      </Dialog>

      <TlAgreementValueDialog
        isOpen={isAgreementOpen}
        onClose={() => setIsAgreementOpen(false)}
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

export default TlCostSheetModal;

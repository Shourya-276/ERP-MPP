import { Check, ChevronDown, Plus } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import {
  formatInrAmount,
  GST_RATE_OPTIONS,
  parseNumericValue,
  STAMP_DUTY_OPTIONS,
} from '../../constants/tlCostSheet.constants';

interface TlCostSheetFormFieldsProps {
  clientNames: string[];
  onChangeClientName: (index: number, val: string) => void;
  onAddClientName: () => void;
  projectName: string;
  onProjectNameChange: (val: string) => void;
  configuration: string;
  onConfigurationChange: (val: string) => void;
  floor: string;
  onFloorChange: (val: string) => void;
  unitNumber: string;
  onUnitNumberChange: (val: string) => void;
  carpetArea: string;
  onCarpetAreaChange: (val: string) => void;
  ratePsf: string;
  onRatePsfChange: (val: string) => void;
  gstRate: string;
  onGstRateChange: (val: string) => void;
  stampDutyRate: string;
  onStampDutyRateChange: (val: string) => void;
  metroCess: string;
  onMetroCessChange: (val: string) => void;
  carParkingCount: number;
  onCarParkingCountChange: (count: number) => void;
  onOpenParkingDialog: () => void;
  regCharges: string;
  onRegChargesChange: (val: string) => void;
  miscCharges: string;
  onMiscChargesChange: (val: string) => void;
  saleValue: string;
  onSaleValueChange: (val: string) => void;
}

const RatePopover = ({
  value,
  placeholder,
  options,
  onSelect,
}: { value: string; placeholder: string; options: string[]; onSelect: (val: string) => void }) => (
  <Popover>
    <PopoverTrigger asChild>
      <button type="button" className="w-full h-10 px-3 rounded-lg bg-[#F8FAFC] border border-gray-100 text-xs text-gray-600 flex items-center justify-between">
        <span>{value || 'Select'}</span>
        <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
      </button>
    </PopoverTrigger>
    <PopoverContent align="start" className="w-48 p-2.5 rounded-2xl bg-white shadow-xl border border-gray-100 space-y-1">
      {options.map((opt) => {
        const isSelected = (value || placeholder) === opt;
        return (
          <button key={opt} type="button" onClick={() => onSelect(opt === placeholder ? '' : opt)} className="w-full px-2 py-1.5 rounded-lg hover:bg-[#FAF7FD] flex items-center gap-2 text-left text-xs text-gray-700">
            <span className={cn('w-4 h-4 rounded border flex items-center justify-center shrink-0', isSelected ? 'bg-[#4E2866] border-[#4E2866] text-white' : 'border-gray-300 bg-white')}>
              {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
            </span>
            <span>{opt}</span>
          </button>
        );
      })}
    </PopoverContent>
  </Popover>
);

const INPUT_CLS =
  'w-full h-10 px-3 rounded-lg bg-[#F8FAFC] border border-gray-100 text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200';
const LABEL_CLS = 'text-xs font-semibold text-[#60337C] block mb-1';

const TlCostSheetFormFields = (props: TlCostSheetFormFieldsProps) => {
  const baseSale = parseNumericValue(props.saleValue);
  const gstAmt = formatInrAmount((baseSale * parseNumericValue(props.gstRate)) / 100);
  const stampAmt = formatInrAmount((baseSale * parseNumericValue(props.stampDutyRate)) / 100);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-start">
        <div className="space-y-1.5">
          <label className={LABEL_CLS}>Client Name <span className="text-red-500">*</span></label>
          {props.clientNames.map((name, idx) => (
            <input key={idx} type="text" value={name} onChange={(e) => props.onChangeClientName(idx, e.target.value)} placeholder="Shruti Patil" className={INPUT_CLS} />
          ))}
          <button type="button" onClick={props.onAddClientName} className="text-[11px] font-semibold text-[#60337C] hover:underline inline-flex items-center gap-0.5">
            <Plus className="w-3 h-3" /> Add Name
          </button>
        </div>
        {[
          { label: 'Project Name', val: props.projectName, onChange: props.onProjectNameChange, ph: 'Swastik Legacy' },
          { label: 'Configuration', val: props.configuration, onChange: props.onConfigurationChange, ph: '1 BHK' },
          { label: 'Floor', val: props.floor, onChange: props.onFloorChange, ph: '8 th' },
        ].map((f) => (
          <div key={f.label}>
            <label className={LABEL_CLS}>{f.label} <span className="text-red-500">*</span></label>
            <input type="text" value={f.val} onChange={(e) => f.onChange(e.target.value)} placeholder={f.ph} className={INPUT_CLS} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {[
          { label: 'Unit Number', val: props.unitNumber, onChange: props.onUnitNumberChange, ph: 'eg. A-1201' },
          { label: 'Rera Carpet Area', val: props.carpetArea, onChange: props.onCarpetAreaChange, ph: 'eg. 396' },
          { label: 'Rate per square foot (psf)', val: props.ratePsf, onChange: props.onRatePsfChange, ph: 'eg.23500rs' },
        ].map((f) => (
          <div key={f.label}>
            <label className={LABEL_CLS}>{f.label} <span className="text-red-500">*</span></label>
            <input type="text" value={f.val} onChange={(e) => f.onChange(e.target.value)} placeholder={f.ph} className={INPUT_CLS} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5">
        <div>
          <label className={LABEL_CLS}>GST <span className="text-red-500">*</span></label>
          <RatePopover value={props.gstRate} placeholder="Select GST" options={GST_RATE_OPTIONS} onSelect={props.onGstRateChange} />
        </div>
        <div>
          <label className={LABEL_CLS}>GST Amt <span className="text-red-500">*</span></label>
          <input type="text" readOnly value={gstAmt} className={INPUT_CLS} />
        </div>
        <div>
          <label className={LABEL_CLS}>Stamp Duty <span className="text-red-500">*</span></label>
          <RatePopover value={props.stampDutyRate} placeholder="Select Stamp Duty" options={STAMP_DUTY_OPTIONS} onSelect={props.onStampDutyRateChange} />
        </div>
        <div>
          <label className={LABEL_CLS}>Metro cess <span className="text-red-500">*</span></label>
          <input type="text" value={props.metroCess} onChange={(e) => props.onMetroCessChange(e.target.value)} className={INPUT_CLS} />
        </div>
        <div>
          <label className={LABEL_CLS}>Stamp Duty Amt <span className="text-red-500">*</span></label>
          <input type="text" readOnly value={stampAmt} className={INPUT_CLS} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[160px_180px_1fr_1fr] gap-3.5 items-end">
        <div>
          <label className={LABEL_CLS}>Parking <span className="text-red-500">*</span></label>
          <button type="button" onClick={props.onOpenParkingDialog} className="w-full h-10 px-3 rounded-lg bg-[#60337C] hover:bg-[#4D2666] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5">
            <Plus className="w-3.5 h-3.5" /> Add Parking
          </button>
        </div>
        <div>
          <label className={LABEL_CLS}>Car Parking</label>
          <div className="flex items-center gap-1.5">
            {[0, 1, 2, 3].map((count) => (
              <button
                key={count}
                type="button"
                onClick={() => props.onCarParkingCountChange(count)}
                className={cn(
                  'w-9 h-9 rounded-lg text-xs font-bold border transition-colors',
                  props.carParkingCount === count
                    ? 'bg-[#FF3B4E] text-white border-[#FF3B4E]'
                    : 'bg-[#F8FAFC] text-gray-700 border-gray-200 hover:bg-gray-100'
                )}
              >
                {count}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className={LABEL_CLS}>Registration Charges <span className="text-red-500">*</span></label>
          <input type="text" value={props.regCharges} onChange={(e) => props.onRegChargesChange(e.target.value)} placeholder="eg. A-1201" className={INPUT_CLS} />
        </div>
        <div>
          <label className={LABEL_CLS}>Miscellaneous(Scn) <span className="text-red-500">*</span></label>
          <input type="text" value={props.miscCharges} onChange={(e) => props.onMiscChargesChange(e.target.value)} placeholder="eg. 396" className={INPUT_CLS} />
        </div>
      </div>

      <div>
        <label className={LABEL_CLS}>Sale Value <span className="text-red-500">*</span></label>
        <input type="text" value={props.saleValue} onChange={(e) => props.onSaleValueChange(e.target.value)} placeholder="eg.1,34,50,000" className={INPUT_CLS} />
      </div>
    </div>
  );
};

export default TlCostSheetFormFields;

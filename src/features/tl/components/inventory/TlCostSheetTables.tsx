import { Plus, Save, Trash2 } from 'lucide-react';
import {
  formatInrAmount,
  type CostSheetChargeRow,
  type CostSheetPaymentRow,
} from '../../constants/tlCostSheet.constants';

interface TlCostSheetTablesProps {
  totalA: number;
  otherCharges: CostSheetChargeRow[];
  onChangeChargeAmount: (id: string, amount: string) => void;
  onRemoveCharge: (id: string) => void;
  totalB: number;
  grandTotal: number;
  paymentTerms: CostSheetPaymentRow[];
  onChangePaymentTerm: (id: string, term: string) => void;
  onAddPaymentTerm: () => void;
  onRemovePaymentTerm: (id: string) => void;
  clientSignature: string;
  onClientSignatureChange: (val: string) => void;
  managerSignature: string;
  onManagerSignatureChange: (val: string) => void;
  onSave: () => void;
}

const TlCostSheetTables = ({
  totalA,
  otherCharges,
  onChangeChargeAmount,
  onRemoveCharge,
  totalB,
  grandTotal,
  paymentTerms,
  onChangePaymentTerm,
  onAddPaymentTerm,
  onRemovePaymentTerm,
  clientSignature,
  onClientSignatureChange,
  managerSignature,
  onManagerSignatureChange,
  onSave,
}: TlCostSheetTablesProps) => {
  return (
    <div className="space-y-4">
      <div className="rounded-lg bg-[#FFF5CC] border border-[#F5E6A3] grid grid-cols-[1.6fr_1fr] px-4 py-2 text-xs font-bold text-[#1E142D]">
        <span className="text-center">TOTAL (A)</span>
        <span>{formatInrAmount(totalA)}</span>
      </div>

      <div className="rounded-lg border border-gray-200 overflow-hidden text-xs">
        <div className="grid grid-cols-[70px_1fr_200px_70px] bg-[#FAF5FC] border-b border-gray-200 font-bold text-[#4A1D59] px-3 py-2">
          <span>SR. NO.</span>
          <span>OTHER CHARGES</span>
          <span>AMOUNT (In Rs.)</span>
          <span className="text-center">ACTION</span>
        </div>

        <div className="divide-y divide-gray-100 bg-white">
          {otherCharges.map((row, idx) => (
            <div
              key={row.id}
              className="grid grid-cols-[70px_1fr_200px_70px] items-center px-3 py-2.5 gap-2"
            >
              <span className="font-semibold text-gray-700">{idx + 1}</span>
              <span className="whitespace-pre-line text-gray-700 font-medium leading-relaxed">
                {row.label}
              </span>
              <input
                type="text"
                value={row.amount}
                onChange={(e) => onChangeChargeAmount(row.id, e.target.value)}
                placeholder="Enter amount"
                className="h-8 px-2.5 rounded-md border border-transparent hover:border-gray-200 focus:border-purple-300 text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none"
              />
              <div className="flex justify-center">
                <button
                  type="button"
                  aria-label="Delete charge row"
                  onClick={() => onRemoveCharge(row.id)}
                  className="text-red-500 hover:text-red-700 p-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#FFF5CC] border-t border-[#F5E6A3] grid grid-cols-[1.6fr_1fr] px-4 py-2 text-xs font-bold text-[#1E142D]">
          <span className="text-center">TOTAL (B)</span>
          <span>{formatInrAmount(totalB)}</span>
        </div>
      </div>

      <div className="rounded-lg bg-[#FFF5CC] border border-[#F5E6A3] grid grid-cols-[1.6fr_1fr] px-4 py-2 text-xs font-bold text-[#1E142D]">
        <span className="text-center">GRAND TOTAL (A+B)</span>
        <span>{formatInrAmount(grandTotal)}/-</span>
      </div>

      <div className="rounded-lg border border-gray-200 overflow-hidden text-xs bg-white">
        <div className="bg-[#FAF5FC] border-b border-gray-200 py-2 text-center font-bold text-[#4A1D59]">
          PAYMENT STRUCTURE
        </div>

        <div className="divide-y divide-gray-100">
          {paymentTerms.map((row, idx) => (
            <div
              key={row.id}
              className="grid grid-cols-[54px_1fr_44px] items-center px-3 py-1.5 gap-2"
            >
              <span className="text-center font-bold text-gray-700">{idx + 1}</span>
              <input
                type="text"
                value={row.term}
                onChange={(e) => onChangePaymentTerm(row.id, e.target.value)}
                placeholder="Enter payment term"
                className="h-8 px-2 text-xs text-gray-700 focus:outline-none focus:bg-slate-50 rounded"
              />
              <button
                type="button"
                aria-label={`Remove payment term ${idx + 1}`}
                onClick={() => onRemovePaymentTerm(row.id)}
                className="text-red-500 hover:text-red-700 flex justify-center p-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        <div className="px-3 py-2 border-t border-gray-100">
          <button
            type="button"
            onClick={onAddPaymentTerm}
            className="text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] inline-flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Payment Term</span>
          </button>
        </div>
      </div>

      <p className="text-[11px] font-medium text-red-500">
        Note: This cost sheet will be valid for 7 days from the date of generation.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-[#1E142D] uppercase block">
            CLIENT SIGNATURE
          </label>
          <input
            type="text"
            value={clientSignature}
            onChange={(e) => onClientSignatureChange(e.target.value)}
            className="w-full h-12 px-3 rounded-xl border border-gray-300 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-200"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-[#1E142D] uppercase block">
            SR. MANAGER SIGNATURE
          </label>
          <input
            type="text"
            value={managerSignature}
            onChange={(e) => onManagerSignatureChange(e.target.value)}
            className="w-full h-12 px-3 rounded-xl border border-gray-300 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-200"
          />
        </div>
      </div>

      <div className="flex justify-center pt-2">
        <button
          type="button"
          onClick={onSave}
          className="h-10 px-8 rounded-lg bg-[#60337C] hover:bg-[#4D2666] text-white text-xs font-semibold inline-flex items-center gap-2 shadow-sm"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Cost Sheet</span>
        </button>
      </div>
    </div>
  );
};

export default TlCostSheetTables;

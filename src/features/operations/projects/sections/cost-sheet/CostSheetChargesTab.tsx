import { Pencil, Plus, Trash2 } from 'lucide-react';
import type {
  GstRuleItem,
  MiscChargeItem,
  StampDutyStateItem,
} from '@/features/operations/projects/costSheetTypes';

interface CostSheetChargesTabProps {
  gstRules: GstRuleItem[];
  stampDuties: StampDutyStateItem[];
  miscCharges: MiscChargeItem[];
  onAddGstRule: () => void;
  onUpdateGstRate: (id: string, rate: string) => void;
  onAddStampDutyState: () => void;
  onUpdateStampDuty: (
    id: string,
    key: 'male' | 'female' | 'joint',
    value: string
  ) => void;
  onAddMiscCharge: () => void;
  onUpdateMiscCharge: (id: string, value: string) => void;
  onRemoveMiscCharge: (id: string) => void;
}

const CostSheetChargesTab = ({
  gstRules,
  stampDuties,
  miscCharges,
  onAddGstRule,
  onUpdateGstRate,
  onAddStampDutyState,
  onUpdateStampDuty,
  onAddMiscCharge,
  onUpdateMiscCharge,
  onRemoveMiscCharge,
}: CostSheetChargesTabProps) => {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-bold text-[#1a1a1a]">Charges &amp; Taxes</h3>
        <p className="text-[11px] text-gray-500">
          Configure all charges, taxes, and fees applicable to cost sheets
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-xs font-bold text-gray-800">
              GST Configuration
            </h4>
            <p className="text-[11px] text-gray-500">
              Configure GST rates for different property types
            </p>
          </div>
          <button
            type="button"
            onClick={onAddGstRule}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#60337C] text-white text-xs font-semibold hover:bg-[#60337C]"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add GST Rule</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {gstRules.map((rule) => (
            <div
              key={rule.id}
              className="rounded-lg bg-slate-50 border border-gray-100 p-3 space-y-1.5"
            >
              <label className="block text-[11px] font-medium text-gray-600">
                {rule.label}
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={rule.rate}
                  onChange={(e) => onUpdateGstRate(rule.id, e.target.value)}
                  className="w-full h-8 px-2.5 rounded border border-gray-200 bg-white text-xs"
                />
                <span className="text-xs text-gray-500">%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-3 overflow-x-auto">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-xs font-bold text-gray-800">
              Stamp Duty by State
            </h4>
            <p className="text-[11px] text-gray-500">
              Configure stamp duty rates for different states
            </p>
          </div>
          <button
            type="button"
            onClick={onAddStampDutyState}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#60337C] text-white text-xs font-semibold hover:bg-[#60337C]"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add State</span>
          </button>
        </div>

        <table className="w-full text-xs text-left min-w-[520px]">
          <thead>
            <tr className="border-b border-gray-100 text-[10px] font-bold text-gray-500 uppercase">
              <th className="py-2 pr-3">State</th>
              <th className="py-2 px-3">Male (%)</th>
              <th className="py-2 px-3">Female (%)</th>
              <th className="py-2 px-3">Joint (%)</th>
              <th className="py-2 pl-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {stampDuties.map((row) => (
              <tr key={row.id}>
                <td className="py-2.5 pr-3 font-medium text-gray-800">
                  {row.state}
                </td>
                <td className="py-2.5 px-3">
                  <input
                    type="text"
                    value={row.male}
                    onChange={(e) =>
                      onUpdateStampDuty(row.id, 'male', e.target.value)
                    }
                    className="w-16 h-7 px-2 rounded border border-gray-200 text-xs"
                  />
                </td>
                <td className="py-2.5 px-3">
                  <input
                    type="text"
                    value={row.female}
                    onChange={(e) =>
                      onUpdateStampDuty(row.id, 'female', e.target.value)
                    }
                    className="w-16 h-7 px-2 rounded border border-gray-200 text-xs"
                  />
                </td>
                <td className="py-2.5 px-3">
                  <input
                    type="text"
                    value={row.joint}
                    onChange={(e) =>
                      onUpdateStampDuty(row.id, 'joint', e.target.value)
                    }
                    className="w-16 h-7 px-2 rounded border border-gray-200 text-xs"
                  />
                </td>
                <td className="py-2.5 pl-3 text-right">
                  <Pencil className="w-3.5 h-3.5 text-gray-400 inline" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-xs font-bold text-gray-800">
              Miscellaneous Charges
            </h4>
            <p className="text-[11px] text-gray-500">
              Additional fees and charges
            </p>
          </div>
          <button
            type="button"
            onClick={onAddMiscCharge}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#60337C] text-white text-xs font-semibold hover:bg-[#60337C]"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Charge</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {miscCharges.map((charge) => (
            <div
              key={charge.id}
              className="rounded-lg border border-gray-100 p-3 space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-semibold text-gray-700">
                  {charge.label}
                </label>
                <button
                  type="button"
                  aria-label={`Remove ${charge.label}`}
                  onClick={() => onRemoveMiscCharge(charge.id)}
                  className="text-red-400 hover:text-red-600"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="flex items-center gap-1.5">
                {charge.unit === '₹' && (
                  <span className="text-xs text-gray-400">₹</span>
                )}
                <input
                  type="text"
                  placeholder={charge.placeholder}
                  value={charge.value}
                  onChange={(e) =>
                    onUpdateMiscCharge(charge.id, e.target.value)
                  }
                  className="w-full h-8 px-2.5 rounded border border-gray-200 text-xs"
                />
                {charge.unit === '%' && (
                  <span className="text-xs text-gray-500">%</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CostSheetChargesTab;

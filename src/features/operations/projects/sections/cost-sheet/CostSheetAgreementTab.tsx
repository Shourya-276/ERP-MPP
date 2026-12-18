import { Switch } from '@/components/ui/switch';
import type {
  BaseValueCalculationMethod,
  CostSheetSectionState,
} from '@/features/operations/projects/costSheetTypes';

interface CostSheetAgreementTabProps {
  state: CostSheetSectionState;
  onChangeState: (next: CostSheetSectionState) => void;
}

const CALC_METHODS: {
  id: BaseValueCalculationMethod;
  title: string;
  subtitle: string;
}[] = [
    {
      id: 'rera-carpet',
      title: 'RERA Carpet Area × Rate per sq ft',
      subtitle: 'Standard calculation based on carpet area',
    },
    {
      id: 'super-builtup',
      title: 'Super Built-up Area × Rate per sq ft',
      subtitle: 'Include common areas in calculation',
    },
    {
      id: 'fixed',
      title: 'Fixed Agreement Value',
      subtitle: 'Enter a fixed base value directly',
    },
  ];

const CostSheetAgreementTab = ({
  state,
  onChangeState,
}: CostSheetAgreementTabProps) => {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-bold text-[#1a1a1a]">
          Agreement Value Settings
        </h3>
        <p className="text-[11px] text-gray-500">
          Configure calculation rules and default values for agreement
        </p>
      </div>

      <div className="rounded-xl border border-purple-100 bg-[#FAF7FD] p-4 space-y-3">
        <div>
          <h4 className="text-xs font-bold text-[#60337C]">
            Base Value Calculation
          </h4>
          <p className="text-[11px] text-gray-500">
            Configure how base agreement value is calculated
          </p>
        </div>

        <div className="space-y-2.5">
          {CALC_METHODS.map((method) => (
            <label
              key={method.id}
              className="flex items-start gap-2.5 cursor-pointer"
            >
              <input
                type="radio"
                name="base-value-method"
                checked={state.calculationMethod === method.id}
                onChange={() =>
                  onChangeState({ ...state, calculationMethod: method.id })
                }
                className="mt-0.5 accent-[#60337C]"
              />
              <div>
                <p className="text-xs font-semibold text-gray-800">
                  {method.title}
                </p>
                <p className="text-[11px] text-gray-500">{method.subtitle}</p>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-gray-800">
              Include Parking in Agreement Value
            </p>
            <p className="text-[11px] text-gray-500">
              Add parking cost to agreement value
            </p>
          </div>
          <Switch
            checked={state.includeParkingInAgreement}
            onCheckedChange={(checked) =>
              onChangeState({ ...state, includeParkingInAgreement: checked })
            }
          />
        </div>

        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-gray-800">
              Auto-calculate GST
            </p>
            <p className="text-[11px] text-gray-500">
              Automatically calculate GST amount
            </p>
          </div>
          <Switch
            checked={state.autoCalculateGst}
            onCheckedChange={(checked) =>
              onChangeState({ ...state, autoCalculateGst: checked })
            }
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-gray-700 mb-1">
            Round to Nearest
          </label>
          <select
            aria-label="Round to Nearest"
            value={state.roundToNearest}
            onChange={(e) =>
              onChangeState({ ...state, roundToNearest: e.target.value })
            }
            className="w-full h-9 px-3 rounded-lg border border-gray-200 bg-white text-xs text-gray-800"
          >
            <option value="No Rounding">No Rounding</option>
            <option value="Nearest 100">Nearest 100</option>
            <option value="Nearest 1,000">Nearest 1,000</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-gray-700 mb-1">
            Display Currency Format
          </label>
          <select
            aria-label="Display Currency Format"
            value={state.displayCurrencyFormat}
            onChange={(e) =>
              onChangeState({ ...state, displayCurrencyFormat: e.target.value })
            }
            className="w-full h-9 px-3 rounded-lg border border-gray-200 bg-white text-xs text-gray-800"
          >
            <option value="Indian (₹1,24,50,000)">
              Indian (₹1,24,50,000)
            </option>
            <option value="International ($1,245,000)">
              International ($1,245,000)
            </option>
          </select>
        </div>
      </div>

      <div className="rounded-xl border border-amber-200 bg-[#FFFBF0] p-4 space-y-3">
        <p className="text-xs font-bold text-gray-800">Cost Sheet Validity</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div>
            <label className="block text-[11px] font-semibold text-gray-700 mb-1">
              Valid for (Days)
            </label>
            <input
              type="number"
              value={state.validityDays}
              onChange={(e) =>
                onChangeState({ ...state, validityDays: e.target.value })
              }
              className="w-full h-9 px-3 rounded-lg border border-gray-200 bg-white text-xs text-gray-800"
            />
          </div>

          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-gray-800">
                Show validity warning
              </p>
              <p className="text-[11px] text-gray-500">
                Display validity message at bottom
              </p>
            </div>
            <Switch
              checked={state.showValidityWarning}
              onCheckedChange={(checked) =>
                onChangeState({ ...state, showValidityWarning: checked })
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CostSheetAgreementTab;

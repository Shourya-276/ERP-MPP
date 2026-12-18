import { useState } from 'react';
import { cn } from '@/lib/utils';
import type { CostSheetSectionState } from '@/features/operations/projects/costSheetTypes';
import CostSheetFormControlsTab from '@/features/operations/projects/sections/cost-sheet/CostSheetFormControlsTab';
import CostSheetParkingTab from '@/features/operations/projects/sections/cost-sheet/CostSheetParkingTab';
import CostSheetChargesTab from '@/features/operations/projects/sections/cost-sheet/CostSheetChargesTab';
import CostSheetAgreementTab from '@/features/operations/projects/sections/cost-sheet/CostSheetAgreementTab';

interface CostSheetSectionProps {
  state: CostSheetSectionState;
  onChangeState: (next: CostSheetSectionState) => void;
}

type CostSheetSubTab = 'controls' | 'parking' | 'charges' | 'agreement';

const SUB_TABS: { id: CostSheetSubTab; label: string }[] = [
  { id: 'controls', label: 'Form Controls' },
  { id: 'parking', label: 'Parking Configuration' },
  { id: 'charges', label: 'Charges & Taxes' },
  { id: 'agreement', label: 'Agreement Value Settings' },
];

const CostSheetSection = ({ state, onChangeState }: CostSheetSectionProps) => {
  const [activeTab, setActiveTab] = useState<CostSheetSubTab>('controls');

  return (
    <div className="space-y-5">
      <div className="border-b border-gray-200 flex flex-wrap gap-6">
        {SUB_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'pb-2.5 text-xs font-semibold border-b-2 -mb-[1px] transition-colors',
              activeTab === tab.id
                ? 'border-[#60337C] text-[#60337C]'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'controls' && (
        <CostSheetFormControlsTab
          fields={state.fields}
          onAddField={() =>
            onChangeState({
              ...state,
              fields: [
                ...state.fields,
                {
                  id: `cs-${Date.now()}`,
                  fieldName: 'New Field',
                  type: 'Text',
                  required: false,
                  editable: true,
                  defaultValue: '',
                },
              ],
            })
          }
          onUpdateField={(id, key, value) =>
            onChangeState({
              ...state,
              fields: state.fields.map((f) =>
                f.id === id ? { ...f, [key]: value } : f
              ),
            })
          }
          onRemoveField={(id) =>
            onChangeState({
              ...state,
              fields: state.fields.filter((f) => f.id !== id),
            })
          }
        />
      )}

      {activeTab === 'parking' && (
        <CostSheetParkingTab
          parkingOptions={state.parkingOptions}
          maxSlots={state.maxParkingSlotsPerUnit}
          allowMultiple={state.allowMultipleParkingTypes}
          onToggleStatus={(id) =>
            onChangeState({
              ...state,
              parkingOptions: state.parkingOptions.map((o) =>
                o.id === id
                  ? { ...o, status: o.status === 'Active' ? 'Inactive' : 'Active' }
                  : o
              ),
            })
          }
          onRemoveOption={(id) =>
            onChangeState({
              ...state,
              parkingOptions: state.parkingOptions.filter((o) => o.id !== id),
            })
          }
          onChangeMaxSlots={(value) =>
            onChangeState({ ...state, maxParkingSlotsPerUnit: value })
          }
          onChangeAllowMultiple={(value) =>
            onChangeState({ ...state, allowMultipleParkingTypes: value })
          }
        />
      )}

      {activeTab === 'charges' && (
        <CostSheetChargesTab
          gstRules={state.gstRules}
          stampDuties={state.stampDuties}
          miscCharges={state.miscCharges}
          onAddGstRule={() =>
            onChangeState({
              ...state,
              gstRules: [
                ...state.gstRules,
                { id: `gst-${Date.now()}`, label: 'Custom GST Rule', rate: '0' },
              ],
            })
          }
          onUpdateGstRate={(id, rate) =>
            onChangeState({
              ...state,
              gstRules: state.gstRules.map((r) =>
                r.id === id ? { ...r, rate } : r
              ),
            })
          }
          onAddStampDutyState={() =>
            onChangeState({
              ...state,
              stampDuties: [
                ...state.stampDuties,
                {
                  id: `sd-${Date.now()}`,
                  state: 'Karnataka',
                  male: '5',
                  female: '5',
                  joint: '5',
                },
              ],
            })
          }
          onUpdateStampDuty={(id, key, value) =>
            onChangeState({
              ...state,
              stampDuties: state.stampDuties.map((s) =>
                s.id === id ? { ...s, [key]: value } : s
              ),
            })
          }
          onAddMiscCharge={() =>
            onChangeState({
              ...state,
              miscCharges: [
                ...state.miscCharges,
                {
                  id: `mc-${Date.now()}`,
                  label: 'New Charge',
                  value: '0',
                  unit: '₹',
                  placeholder: 'Amount',
                },
              ],
            })
          }
          onUpdateMiscCharge={(id, value) =>
            onChangeState({
              ...state,
              miscCharges: state.miscCharges.map((c) =>
                c.id === id ? { ...c, value } : c
              ),
            })
          }
          onRemoveMiscCharge={(id) =>
            onChangeState({
              ...state,
              miscCharges: state.miscCharges.filter((c) => c.id !== id),
            })
          }
        />
      )}

      {activeTab === 'agreement' && (
        <CostSheetAgreementTab state={state} onChangeState={onChangeState} />
      )}
    </div>
  );
};

export default CostSheetSection;

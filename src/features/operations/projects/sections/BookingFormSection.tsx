import { useState } from 'react';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import type {
  BookingFieldConfig,
  BookingFormSectionState,
  BookingFormTabId,
} from '@/features/operations/projects/bookingFormTypes';
import BookingFieldsTable from '@/features/operations/projects/sections/booking-form/BookingFieldsTable';
import BookingDeclarationTab from '@/features/operations/projects/sections/booking-form/BookingDeclarationTab';

interface BookingFormSectionProps {
  state: BookingFormSectionState;
  onChangeState: (next: BookingFormSectionState) => void;
}

const BOOKING_SUB_TABS: {
  id: BookingFormTabId;
  label: string;
  heading: string;
}[] = [
    { id: 'apartment', label: 'Apartment Details', heading: 'Apartment Details Configuration' },
    { id: 'customer', label: 'Customer Information', heading: 'Customer Information Controls' },
    { id: 'address', label: 'Address Details', heading: 'Address & Communication Settings' },
    { id: 'payment', label: 'Payment Information', heading: 'Payment Structure Controls' },
    { id: 'source', label: 'Source of Booking', heading: 'Booking Source & Channel Partner Controls' },
    { id: 'declaration', label: 'Declaration', heading: 'Declaration Text Master' },
    { id: 'signatures', label: 'Signatures', heading: 'Signature & Approval Controls' },
  ];

const BookingFormSection = ({
  state,
  onChangeState,
}: BookingFormSectionProps) => {
  const [activeTab, setActiveTab] = useState<BookingFormTabId>('apartment');
  const currentMeta =
    BOOKING_SUB_TABS.find((t) => t.id === activeTab) ?? BOOKING_SUB_TABS[0];

  const updateTabFields = (
    tab: Exclude<BookingFormTabId, 'declaration'>,
    updater: (prev: BookingFieldConfig[]) => BookingFieldConfig[]
  ) => {
    onChangeState({
      ...state,
      fieldsByTab: {
        ...state.fieldsByTab,
        [tab]: updater(state.fieldsByTab[tab]),
      },
    });
  };

  return (
    <div className="space-y-4">
      <div className="border-b border-gray-200 overflow-x-auto">
        <div className="flex items-center gap-5 min-w-max">
          {BOOKING_SUB_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'pb-2.5 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors',
                activeTab === tab.id
                  ? 'border-[#60337C] text-[#60337C]'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <h3 className="text-sm font-bold text-[#1a1a1a]">
        {currentMeta.heading}
      </h3>

      {activeTab === 'source' && (
        <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-gray-800">
              Enable Channel Partner Module
            </p>
            <p className="text-[11px] text-gray-500">
              Allow brokerage information collection only if the source of
              payment is through &lsquo;Channel Partner&rsquo;
            </p>
          </div>
          <Switch
            checked={state.enableChannelPartnerModule}
            onCheckedChange={(checked) =>
              onChangeState({ ...state, enableChannelPartnerModule: checked })
            }
          />
        </div>
      )}

      {activeTab === 'declaration' ? (
        <BookingDeclarationTab
          mandatory={state.declarationMandatory}
          content={state.declarationContent}
          previewChecked={state.declarationPreviewChecked}
          onChangeMandatory={(checked) =>
            onChangeState({ ...state, declarationMandatory: checked })
          }
          onChangeContent={(content) =>
            onChangeState({ ...state, declarationContent: content })
          }
          onChangePreviewChecked={(checked) =>
            onChangeState({ ...state, declarationPreviewChecked: checked })
          }
        />
      ) : (
        <BookingFieldsTable
          fields={state.fieldsByTab[activeTab]}
          onAddField={() =>
            updateTabFields(activeTab, (prev) => [
              ...prev,
              {
                id: `bf-${Date.now()}`,
                fieldName: 'Custom Field',
                type: 'Text',
                required: false,
                defaultValue: '',
              },
            ])
          }
          onUpdateField={(id, key, value) =>
            updateTabFields(activeTab, (prev) =>
              prev.map((f) => (f.id === id ? { ...f, [key]: value } : f))
            )
          }
          onRemoveField={(id) =>
            updateTabFields(activeTab, (prev) =>
              prev.filter((f) => f.id !== id)
            )
          }
        />
      )}

      {activeTab === 'apartment' && (
        <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-gray-800">
              Conditional logic active
            </p>
            <p className="text-[11px] text-gray-500">
              If Parking Quantity &gt; 0 &rarr; Total Parking Cost added to
              Agreement Value
            </p>
          </div>
          <Switch
            checked={state.conditionalParkingLogic}
            onCheckedChange={(checked) =>
              onChangeState({ ...state, conditionalParkingLogic: checked })
            }
          />
        </div>
      )}
    </div>
  );
};

export default BookingFormSection;

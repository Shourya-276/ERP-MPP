import { useState } from 'react';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';
import type {
  PaymentMilestone,
  ProjectAveragesState,
  ProjectFinancialsState,
} from '@/features/operations/projects/projectFinancialsTypes';
import PaymentSchemeAccordion from './PaymentSchemeAccordion';
import CreatePaymentTemplateModal from './CreatePaymentTemplateModal';

interface ProjectFinancialsSectionProps {
  state: ProjectFinancialsState;
  onChangeState: (next: ProjectFinancialsState) => void;
}

const ProjectFinancialsSection = ({
  state,
  onChangeState,
}: ProjectFinancialsSectionProps) => {
  const [openSchemeId, setOpenSchemeId] = useState<string | null>(
    state.schemes[0]?.id ?? null
  );
  const [modalOpen, setModalOpen] = useState(false);

  const handleUpdateMilestone = (
    schemeId: string,
    milestoneId: string,
    key: 'name' | 'percentage' | 'linkedStage',
    value: string
  ) => {
    onChangeState({
      ...state,
      schemes: state.schemes.map((scheme) => {
        if (scheme.id !== schemeId) return scheme;

        if (key === 'percentage') {
          const parsed = Number(value);
          if (value !== '' && Number.isNaN(parsed)) return scheme;

          const otherTotal = scheme.milestones.reduce(
            (sum, m) =>
              m.id === milestoneId ? sum : sum + (Number(m.percentage) || 0),
            0
          );
          const maxAllowed = Math.max(
            0,
            Math.round((100 - otherTotal) * 100) / 100
          );

          let nextValue = value;
          if (value !== '') {
            if (parsed < 0) {
              nextValue = '0';
            } else if (parsed > maxAllowed) {
              nextValue = maxAllowed.toFixed(2);
              toast.warning(
                `Total percentage cannot exceed 100%. Max allowed for this milestone is ${maxAllowed.toFixed(2)}%.`
              );
            }
          }

          return {
            ...scheme,
            milestones: scheme.milestones.map((m) =>
              m.id === milestoneId ? { ...m, percentage: nextValue } : m
            ),
          };
        }

        return {
          ...scheme,
          milestones: scheme.milestones.map((m) =>
            m.id === milestoneId ? { ...m, [key]: value } : m
          ),
        };
      }),
    });
  };

  const handleAddMilestone = (schemeId: string) => {
    onChangeState({
      ...state,
      schemes: state.schemes.map((scheme) =>
        scheme.id === schemeId
          ? {
            ...scheme,
            milestones: [
              ...scheme.milestones,
              {
                id: `milestone-${Date.now()}`,
                name: 'New Milestone',
                percentage: '0.00',
                linkedStage: '',
              },
            ],
          }
          : scheme
      ),
    });
  };

  const handleRemoveMilestone = (schemeId: string, milestoneId: string) => {
    onChangeState({
      ...state,
      schemes: state.schemes.map((scheme) =>
        scheme.id === schemeId
          ? {
            ...scheme,
            milestones: scheme.milestones.filter((m) => m.id !== milestoneId),
          }
          : scheme
      ),
    });
  };

  const handleSaveTemplate = (
    title: string,
    milestones: PaymentMilestone[]
  ) => {
    const newId = `scheme-${Date.now()}`;
    onChangeState({
      ...state,
      schemes: [...state.schemes, { id: newId, title, milestones }],
    });
    setOpenSchemeId(newId);
  };

  const updateAverage = (key: keyof ProjectAveragesState, value: string) => {
    onChangeState({
      ...state,
      averages: { ...state.averages, [key]: value },
    });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xs font-bold text-gray-800">
            A) Payment Schedule
          </h3>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#60337C] text-white text-xs font-semibold hover:bg-[#60337C]"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Payment Scheme</span>
          </button>
        </div>

        <div className="space-y-2.5">
          {state.schemes.map((scheme) => (
            <PaymentSchemeAccordion
              key={scheme.id}
              scheme={scheme}
              isOpen={openSchemeId === scheme.id}
              onToggle={() =>
                setOpenSchemeId((prev) =>
                  prev === scheme.id ? null : scheme.id
                )
              }
              onUpdateMilestone={(mId, key, val) =>
                handleUpdateMilestone(scheme.id, mId, key, val)
              }
              onAddMilestone={() => handleAddMilestone(scheme.id)}
              onRemoveMilestone={(mId) => handleRemoveMilestone(scheme.id, mId)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-xs font-bold text-gray-800">B) Project Averages</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              key: 'actualAverage' as const,
              label: 'Actual Average (Current)',
              value: state.averages.actualAverage,
            },
            {
              key: 'developerAverage' as const,
              label: 'Developer Average',
              value: state.averages.developerAverage,
            },
            {
              key: 'unsoldCarpetAreaAvg' as const,
              label: 'Unsold Carpet Area Avg.',
              value: state.averages.unsoldCarpetAreaAvg,
            },
          ].map((item) => (
            <div
              key={item.key}
              className="rounded-xl border border-[#E0E7FF] bg-[#EEF2FF] p-4 space-y-2"
            >
              <label className="block text-[11px] font-semibold text-[#4F46E5]">
                {item.label}
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                  ₹
                </span>
                <input
                  type="text"
                  value={item.value}
                  onChange={(e) => updateAverage(item.key, e.target.value)}
                  className="w-full h-9 pl-7 pr-3 rounded-lg border border-gray-200 bg-white text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <CreatePaymentTemplateModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onSaveTemplate={handleSaveTemplate}
      />
    </div>
  );
};

export default ProjectFinancialsSection;

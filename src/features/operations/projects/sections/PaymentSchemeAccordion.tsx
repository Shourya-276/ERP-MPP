import { Minus, Plus, Trash2 } from 'lucide-react';
import type { PaymentScheme } from '@/features/operations/projects/projectFinancialsTypes';

interface PaymentSchemeAccordionProps {
  scheme: PaymentScheme;
  isOpen: boolean;
  onToggle: () => void;
  onUpdateMilestone: (
    milestoneId: string,
    key: 'name' | 'percentage' | 'linkedStage',
    value: string
  ) => void;
  onAddMilestone: () => void;
  onRemoveMilestone: (milestoneId: string) => void;
}

const PaymentSchemeAccordion = ({
  scheme,
  isOpen,
  onToggle,
  onUpdateMilestone,
  onAddMilestone,
  onRemoveMilestone,
}: PaymentSchemeAccordionProps) => {
  const totalPercentage = scheme.milestones.reduce(
    (sum, m) => sum + (Number(m.percentage) || 0),
    0
  );
  const remainingPercentage = Math.max(
    0,
    Math.round((100 - totalPercentage) * 100) / 100
  );

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-4 py-3 bg-slate-50/70 hover:bg-slate-50 flex items-center justify-between text-left"
      >
        <span className="text-xs font-bold text-gray-800">{scheme.title}</span>
        {isOpen ? (
          <Minus className="w-3.5 h-3.5 text-gray-600" />
        ) : (
          <Plus className="w-3.5 h-3.5 text-gray-600" />
        )}
      </button>

      {isOpen && (
        <div className="p-4 space-y-3 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-600">
                <th className="py-2 pr-3">Milestone Name</th>
                <th className="py-2 px-3 text-right">% Payable</th>
                {scheme.isClp && (
                  <>
                    <th className="py-2 px-3">Linked Construction Stage</th>
                    <th className="py-2 pl-3 text-right">Actions</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {scheme.milestones.map((m) => (
                <tr key={m.id}>
                  <td className="py-2.5 pr-3 text-gray-700">
                    {scheme.isClp ? (
                      <input
                        type="text"
                        value={m.name}
                        onChange={(e) =>
                          onUpdateMilestone(m.id, 'name', e.target.value)
                        }
                        className="w-full h-7 px-2 rounded border border-gray-200 text-xs text-gray-800"
                      />
                    ) : (
                      m.name
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    {scheme.isClp ? (
                      <div className="inline-flex items-center gap-1">
                        <input
                          type="number"
                          min={0}
                          max={Math.max(
                            0,
                            Math.round(
                              (100 -
                                (totalPercentage -
                                  (Number(m.percentage) || 0))) *
                                100
                            ) / 100
                          )}
                          step="0.5"
                          value={m.percentage}
                          onChange={(e) =>
                            onUpdateMilestone(m.id, 'percentage', e.target.value)
                          }
                          className="w-16 h-7 px-2 rounded border border-gray-200 text-xs text-right"
                        />
                        <span className="text-gray-500">%</span>
                      </div>
                    ) : (
                      <span className="inline-block px-2.5 py-1 rounded border border-gray-200 text-[11px] text-gray-700">
                        {m.percentage}%
                      </span>
                    )}
                  </td>
                  {scheme.isClp && (
                    <>
                      <td className="py-2.5 px-3">
                        <input
                          type="text"
                          value={m.linkedStage ?? ''}
                          onChange={(e) =>
                            onUpdateMilestone(
                              m.id,
                              'linkedStage',
                              e.target.value
                            )
                          }
                          className="w-full h-7 px-2 rounded border border-gray-200 text-xs text-gray-700"
                        />
                      </td>
                      <td className="py-2.5 pl-3 text-right">
                        <button
                          type="button"
                          aria-label={`Delete ${m.name}`}
                          onClick={() => onRemoveMilestone(m.id)}
                          className="p-1 rounded text-red-500 hover:bg-red-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>

          <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
            {scheme.isClp ? (
              <button
                type="button"
                onClick={onAddMilestone}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-[11px] font-semibold hover:bg-emerald-100"
              >
                <Plus className="w-3 h-3" />
                <span>Add Milestone</span>
              </button>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-3 text-xs font-bold text-gray-800">
              {scheme.isClp && remainingPercentage > 0 && (
                <span className="text-[11px] font-medium text-amber-600">
                  Remaining: {remainingPercentage.toFixed(2)}%
                </span>
              )}
              <span>Total</span>
              <span
                className={
                  totalPercentage > 100
                    ? 'text-red-600'
                    : Math.abs(totalPercentage - 100) < 0.01
                      ? 'text-emerald-600'
                      : 'text-gray-800'
                }
              >
                {totalPercentage.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentSchemeAccordion;

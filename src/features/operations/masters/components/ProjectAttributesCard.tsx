import { Pencil, Plus, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type {
  MasterLabelItem,
  TowerNamingConfig,
  TowerNamingMode,
} from '@/features/operations/masters/mastersTypes';

interface ProjectAttributesCardProps {
  viewTypes: MasterLabelItem[];
  constructionStatuses: MasterLabelItem[];
  towerNaming: TowerNamingConfig;
  onAddViewType: () => void;
  onEditViewType: (item: MasterLabelItem) => void;
  onDeleteViewType: (id: string) => void;
  onAddStatus: () => void;
  onEditStatus: (item: MasterLabelItem) => void;
  onChangeTowerNaming: (next: TowerNamingConfig) => void;
}

const TOWER_NAMING_CARDS: Array<{
  mode: TowerNamingMode;
  title: string;
  subtitle?: string;
}> = [
    { mode: 'alphabetical', title: 'Alphabetical', subtitle: 'A, B, C...' },
    { mode: 'numeric', title: 'Numeric', subtitle: 'T1, T2, T3...' },
    { mode: 'custom', title: 'Custom' },
  ];

const ProjectAttributesCard = ({
  viewTypes,
  constructionStatuses,
  towerNaming,
  onAddViewType,
  onEditViewType,
  onDeleteViewType,
  onAddStatus,
  onEditStatus,
  onChangeTowerNaming,
}: ProjectAttributesCardProps) => {
  return (
    <section className="bg-white rounded-2xl border border-gray-200/90 p-5 space-y-6 shadow-2xs">
      <h2 className="text-sm font-bold text-gray-900">Project Attributes</h2>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold text-gray-700">A. View Types</h3>
          <button
            type="button"
            onClick={onAddViewType}
            className="inline-flex items-center gap-1 text-xs font-semibold text-gray-700 hover:text-[#60337C]"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add View Type</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {viewTypes.map((viewType) => (
            <div
              key={viewType.id}
              className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-gray-200/80"
            >
              <span className="text-xs font-medium text-gray-800">
                {viewType.label}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label={`Edit ${viewType.label}`}
                  onClick={() => onEditViewType(viewType)}
                  className="p-1 rounded text-gray-500 hover:bg-gray-100 hover:text-[#60337C]"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  aria-label={`Delete ${viewType.label}`}
                  onClick={() => onDeleteViewType(viewType.id)}
                  className="p-1 rounded text-red-500 hover:bg-red-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold text-gray-700">
            B. Construction Status
          </h3>
          <button
            type="button"
            onClick={onAddStatus}
            className="inline-flex items-center gap-1 text-xs font-semibold text-gray-700 hover:text-[#60337C]"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Status</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {constructionStatuses.map((status) => (
            <div
              key={status.id}
              className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-gray-200/80"
            >
              <span className="text-xs font-medium text-gray-800 truncate">
                {status.label}
              </span>
              <button
                type="button"
                aria-label={`Edit ${status.label}`}
                onClick={() => onEditStatus(status)}
                className="p-1 rounded text-gray-500 hover:bg-gray-100 hover:text-[#60337C] shrink-0"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-xs font-semibold text-gray-700">
          C. Tower Naming Logic
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {TOWER_NAMING_CARDS.map((card) => {
            const selected = towerNaming.mode === card.mode;
            return (
              <div
                key={card.mode}
                role="button"
                tabIndex={0}
                onClick={() =>
                  onChangeTowerNaming({ ...towerNaming, mode: card.mode })
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onChangeTowerNaming({ ...towerNaming, mode: card.mode });
                  }
                }}
                className={cn(
                  'rounded-xl border p-3.5 text-left transition-colors cursor-pointer space-y-1.5',
                  selected
                    ? 'border-[#60337C] bg-[#FAF7FD]'
                    : 'border-gray-200/80 bg-white hover:border-purple-200'
                )}
              >
                <p
                  className={cn(
                    'text-xs font-semibold',
                    selected ? 'text-[#60337C]' : 'text-gray-800'
                  )}
                >
                  {card.title}
                </p>

                {card.mode === 'custom' ? (
                  <input
                    type="text"
                    placeholder="Enter pattern"
                    value={towerNaming.customPattern}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (towerNaming.mode !== 'custom') {
                        onChangeTowerNaming({
                          ...towerNaming,
                          mode: 'custom',
                        });
                      }
                    }}
                    onChange={(e) =>
                      onChangeTowerNaming({
                        mode: 'custom',
                        customPattern: e.target.value,
                      })
                    }
                    className="w-full h-8 px-2.5 rounded-lg border border-gray-200 bg-gray-50 text-xs text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-200"
                  />
                ) : (
                  <p className="text-[11px] text-gray-400">{card.subtitle}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectAttributesCard;

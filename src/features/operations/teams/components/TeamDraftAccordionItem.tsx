import { ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import type { DirectoryEmployee, DraftTeamInput } from '@/features/operations/teams/teamsTypes';
import { EmployeeStackPicker, ProjectChipPicker } from './MemberMultiSelect';

interface TeamDraftAccordionItemProps {
  draft: DraftTeamInput;
  index: number;
  isExpanded: boolean;
  canRemove: boolean;
  directory: DirectoryEmployee[];
  availableProjects: string[];
  onToggleExpand: () => void;
  onRemove: () => void;
  onUpdate: (updater: (prev: DraftTeamInput) => DraftTeamInput) => void;
}

const TeamDraftAccordionItem = ({
  draft,
  index,
  isExpanded,
  canRemove,
  directory,
  availableProjects,
  onToggleExpand,
  onRemove,
  onUpdate,
}: TeamDraftAccordionItemProps) => {
  return (
    <div className="rounded-xl border border-gray-200 overflow-hidden">
      <div className="px-3.5 py-2.5 bg-gray-50/70 flex items-center justify-between">
        <button
          type="button"
          onClick={onToggleExpand}
          className="flex items-center gap-2 text-xs font-semibold text-gray-800"
        >
          <span>{draft.name.trim() || `Team ${index + 1}`}</span>
        </button>
        <div className="flex items-center gap-1">
          {canRemove && (
            <button
              type="button"
              aria-label={`Remove Team ${index + 1}`}
              onClick={onRemove}
              className="p-1 rounded text-gray-400 hover:text-red-500"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            aria-label={`Toggle Team ${index + 1}`}
            onClick={onToggleExpand}
            className="p-1 rounded text-gray-500 hover:bg-gray-200/60"
          >
            {isExpanded ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="p-3.5 space-y-3 border-t border-gray-100">
          <div>
            <label className="block text-xs font-semibold text-gray-800 mb-1.5">
              Team Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="ex. Sales Team"
              value={draft.name}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  name: e.target.value,
                }))
              }
              className="w-full h-9 px-3 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
          </div>

          <EmployeeStackPicker
            label="Team Members"
            required
            directory={directory}
            selectedIds={draft.memberIds}
            onChangeIds={(nextIds) =>
              onUpdate((prev) => ({
                ...prev,
                memberIds: nextIds,
              }))
            }
          />

          <ProjectChipPicker
            availableProjects={availableProjects}
            selectedProjects={draft.assignedProjects}
            onChangeProjects={(nextProjects) =>
              onUpdate((prev) => ({
                ...prev,
                assignedProjects: nextProjects,
              }))
            }
          />
        </div>
      )}
    </div>
  );
};

export default TeamDraftAccordionItem;

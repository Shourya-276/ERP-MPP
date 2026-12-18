import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type {
  Department,
  DirectoryEmployee,
  DraftTeamInput,
  TeamEntityStatus,
} from '@/features/operations/teams/teamsTypes';
import { createTeamFromDraft } from '@/features/operations/teams/teamsUtils';
import { EmployeeStackPicker } from './MemberMultiSelect';
import TeamDraftAccordionItem from './TeamDraftAccordionItem';

interface AddDepartmentModalProps {
  open: boolean;
  directory: DirectoryEmployee[];
  availableProjects: string[];
  onClose: () => void;
  onSaveDepartment: (department: Department) => void;
}

function createEmptyTeamDraft(index: number): DraftTeamInput {
  return {
    id: `team-draft-${Date.now()}-${index}`,
    name: '',
    teamLeaders: [],
    memberIds: [],
    assignedProjects: [],
    status: 'Active',
  };
}

const AddDepartmentModal = ({
  open,
  directory,
  availableProjects,
  onClose,
  onSaveDepartment,
}: AddDepartmentModalProps) => {
  const [departmentName, setDepartmentName] = useState('');
  const [reportingManagerIds, setReportingManagerIds] = useState<string[]>([]);
  const [teamDrafts, setTeamDrafts] = useState<DraftTeamInput[]>([
    createEmptyTeamDraft(1),
  ]);
  const [expandedTeamId, setExpandedTeamId] = useState<string>(
    teamDrafts[0]?.id ?? ''
  );
  const [isActive, setIsActive] = useState(true);

  if (!open) return null;

  const resetForm = () => {
    const first = createEmptyTeamDraft(1);
    setDepartmentName('');
    setReportingManagerIds([]);
    setTeamDrafts([first]);
    setExpandedTeamId(first.id);
    setIsActive(true);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleAddTeamDraft = () => {
    const next = createEmptyTeamDraft(teamDrafts.length + 1);
    setTeamDrafts((prev) => [...prev, next]);
    setExpandedTeamId(next.id);
  };

  const handleUpdateDraft = (
    id: string,
    updater: (draft: DraftTeamInput) => DraftTeamInput
  ) => {
    setTeamDrafts((prev) =>
      prev.map((draft) => (draft.id === id ? updater(draft) : draft))
    );
  };

  const handleRemoveDraft = (id: string) => {
    if (teamDrafts.length <= 1) return;
    setTeamDrafts((prev) => prev.filter((draft) => draft.id !== id));
  };

  const canSave =
    departmentName.trim().length > 0 &&
    teamDrafts.some((draft) => draft.name.trim().length > 0);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!canSave) return;

    const status: TeamEntityStatus = isActive ? 'Active' : 'Inactive';
    const reportingManagers = reportingManagerIds
      .map((id) => directory.find((emp) => emp.id === id)?.name)
      .filter((name): name is string => Boolean(name));

    const teams = teamDrafts
      .filter((draft) => draft.name.trim().length > 0)
      .map((draft, idx) =>
        createTeamFromDraft(
          {
            ...draft,
            id: `team-${Date.now()}-${idx + 1}`,
            teamLeaders:
              draft.teamLeaders.length > 0
                ? draft.teamLeaders
                : reportingManagers.slice(0, 1),
            status,
          },
          directory
        )
      );

    onSaveDepartment({
      id: `dept-${Date.now()}`,
      name: departmentName.trim(),
      status,
      reportingManagers,
      teams,
    });

    resetForm();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-department-title"
    >
      <div className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] flex flex-col shadow-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
          <h2
            id="add-department-title"
            className="text-sm font-bold text-gray-900"
          >
            Add Department
          </h2>
          <button
            type="button"
            aria-label="Close Add Department modal"
            onClick={handleClose}
            className="p-1 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-5 space-y-4 overflow-y-auto flex-1"
        >
          <div>
            <label className="block text-xs font-semibold text-gray-800 mb-1.5">
              Name of Department <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="ex. Marketing"
              value={departmentName}
              onChange={(e) => setDepartmentName(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
          </div>

          <EmployeeStackPicker
            label="Reporting Manager"
            required
            placeholder="Select team members"
            directory={directory}
            selectedIds={reportingManagerIds}
            onChangeIds={setReportingManagerIds}
            showCards={false}
          />

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-800">
                Teams <span className="text-red-500">*</span>
              </span>
              <button
                type="button"
                onClick={handleAddTeamDraft}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#60337C] hover:underline"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Team</span>
              </button>
            </div>

            {teamDrafts.map((draft, index) => {
              const isExpanded = expandedTeamId === draft.id;
              return (
                <TeamDraftAccordionItem
                  key={draft.id}
                  draft={draft}
                  index={index}
                  isExpanded={isExpanded}
                  canRemove={teamDrafts.length > 1}
                  directory={directory}
                  availableProjects={availableProjects}
                  onToggleExpand={() =>
                    setExpandedTeamId(isExpanded ? '' : draft.id)
                  }
                  onRemove={() => handleRemoveDraft(draft.id)}
                  onUpdate={(updater) => handleUpdateDraft(draft.id, updater)}
                />
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-semibold text-gray-800">Active</span>
            <button
              type="button"
              role="switch"
              aria-checked={isActive}
              aria-label="Department active status"
              onClick={() => setIsActive((prev) => !prev)}
              className={cn(
                'w-10 h-5 rounded-full p-0.5 transition-colors flex items-center',
                isActive ? 'bg-[#60337C] justify-end' : 'bg-gray-300 justify-start'
              )}
            >
              <span className="w-4 h-4 rounded-full bg-white shadow-xs" />
            </button>
          </div>

          <button
            type="submit"
            disabled={!canSave}
            className="w-full h-10 rounded-xl bg-[#60337C] hover:bg-[#60337C] text-white text-xs font-semibold transition-colors disabled:opacity-40"
          >
            Save
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddDepartmentModal;

import { useState } from 'react';
import { Plus } from 'lucide-react';
import type {
  Department,
  DepartmentTeam,
  DirectoryEmployee,
} from './teamsTypes';
import TeamCard from '@/features/operations/teams/components/TeamCard';
import TeamFormModal from '@/features/operations/teams/components/TeamFormModal';

interface DepartmentTeamsViewProps {
  department: Department;
  directory: DirectoryEmployee[];
  availableProjects: string[];
  onBackToDepartments: () => void;
  onSelectTeam: (teamId: string) => void;
  onSaveTeam: (departmentId: string, team: DepartmentTeam, isEdit: boolean) => void;
}

const DepartmentTeamsView = ({
  department,
  directory,
  availableProjects,
  onBackToDepartments,
  onSelectTeam,
  onSaveTeam,
}: DepartmentTeamsViewProps) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTeam, setEditingTeam] = useState<DepartmentTeam | null>(null);

  const openAddModal = () => {
    setEditingTeam(null);
    setModalOpen(true);
  };

  const openEditModal = (team: DepartmentTeam) => {
    setEditingTeam(team);
    setModalOpen(true);
  };

  return (
    <div className="space-y-4">
      <nav
        aria-label="Breadcrumb"
        className="text-xs font-medium text-gray-500 flex items-center gap-1.5"
      >
        <button
          type="button"
          onClick={onBackToDepartments}
          className="hover:text-[#60337C] transition-colors"
        >
          Teams
        </button>
        <span>&gt;</span>
        <span className="text-[#60337C] font-semibold">{department.name}</span>
      </nav>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-[#1a1a1a]">
            {department.name} Teams
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Manage the {department.name.toLowerCase()} team and their associated
            projects
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[#60337C] hover:bg-[#60337C] text-white text-xs font-semibold transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Team</span>
        </button>
      </div>

      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        {department.teams.length === 0 ? (
          <div className="py-12 text-center text-xs text-gray-400">
            No teams added under {department.name} yet. Click &ldquo;+ Add
            Team&rdquo; to create one.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {department.teams.map((team) => (
              <TeamCard
                key={team.id}
                team={team}
                onViewDetails={onSelectTeam}
                onEditTeam={openEditModal}
              />
            ))}
          </div>
        )}
      </section>

      <TeamFormModal
        open={modalOpen}
        departmentName={department.name}
        editingTeam={editingTeam}
        directory={directory}
        availableProjects={availableProjects}
        onClose={() => {
          setModalOpen(false);
          setEditingTeam(null);
        }}
        onSaveTeam={(team, isEdit) => onSaveTeam(department.id, team, isEdit)}
      />
    </div>
  );
};

export default DepartmentTeamsView;

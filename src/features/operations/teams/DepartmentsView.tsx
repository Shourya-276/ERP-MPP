import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { Department, DirectoryEmployee } from './teamsTypes';
import DepartmentCard from '@/features/operations/teams/components/DepartmentCard';
import AddDepartmentModal from '@/features/operations/teams/components/AddDepartmentModal';

interface DepartmentsViewProps {
  departments: Department[];
  directory: DirectoryEmployee[];
  availableProjects: string[];
  onSelectDepartment: (departmentId: string) => void;
  onAddDepartment: (department: Department) => void;
}

const DepartmentsView = ({
  departments,
  directory,
  availableProjects,
  onSelectDepartment,
  onAddDepartment,
}: DepartmentsViewProps) => {
  const [isAddOpen, setIsAddOpen] = useState(false);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-[#1a1a1a]">Teams</h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Manage departments and their associated teams
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAddOpen(true)}
          className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[#60337C] hover:bg-[#60337C] text-white text-xs font-semibold transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Department</span>
        </button>
      </div>

      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {departments.map((department) => (
            <DepartmentCard
              key={department.id}
              department={department}
              onViewDepartment={onSelectDepartment}
            />
          ))}
        </div>
      </section>

      <AddDepartmentModal
        open={isAddOpen}
        directory={directory}
        availableProjects={availableProjects}
        onClose={() => setIsAddOpen(false)}
        onSaveDepartment={onAddDepartment}
      />
    </div>
  );
};

export default DepartmentsView;

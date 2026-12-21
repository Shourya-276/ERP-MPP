import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, Plus } from 'lucide-react';
import { toast } from 'sonner';
import OperationsLayout from '@/features/operations/components/OperationsLayout';
import { getProjectsWithDevelopers } from '@/features/operations/shared/operationsSampleData';
import type { ProjectStatus, ProjectWithDeveloper } from '@/features/operations/shared/types';
import {
  filterProjects,
  getDeveloperOptions,
  getStatusOptions,
  paginateProjects,
} from '@/features/operations/dashboard/filterProjects';
import ProjectListTable from '@/features/operations/shared/ProjectListTable';
import ProjectTablePagination from '@/features/operations/shared/ProjectTablePagination';

const ProjectsPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatuses, setSelectedStatuses] = useState<ProjectStatus[]>([]);
  const [selectedDevelopers, setSelectedDevelopers] = useState<string[]>([]);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const allProjects = useMemo(() => getProjectsWithDevelopers(), []);
  const statusOptions = useMemo(() => getStatusOptions(allProjects), [allProjects]);
  const developerOptions = useMemo(
    () => getDeveloperOptions(allProjects),
    [allProjects]
  );

  const filteredProjects = useMemo(
    () =>
      filterProjects(
        allProjects,
        searchQuery,
        selectedStatuses,
        selectedDevelopers
      ),
    [allProjects, searchQuery, selectedStatuses, selectedDevelopers]
  );

  const pagination = useMemo(
    () => paginateProjects(filteredProjects, currentPage, rowsPerPage),
    [filteredProjects, currentPage, rowsPerPage]
  );

  const handleActionClick = (
    action: 'view' | 'edit' | 'download',
    project: ProjectWithDeveloper
  ) => {
    if (action === 'download') {
      toast.info(`Preview only — ${project.name} was not downloaded.`);
      return;
    }
    toast.info(`Preview only — ${action} is not available yet.`);
  };

  return (
    <OperationsLayout>
      <div className="text-xs font-medium text-gray-500 flex items-center gap-1.5">
        <span>Projects</span>
        <span>&gt;</span>
        <span className="text-[#60337C] font-semibold">Projects List</span>
      </div>

      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 pt-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-[#1a1a1a]">Projects</h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Manage projects registered
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toast.info('Preview only — data was not exported.')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/operations/projects/add')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#60337C] text-white text-xs font-semibold hover:bg-[#60337C] transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Project</span>
            </button>
          </div>
        </div>

        <ProjectListTable
          items={pagination.items}
          searchQuery={searchQuery}
          onSearchChange={(value) => {
            setSearchQuery(value);
            setCurrentPage(1);
          }}
          statusOptions={statusOptions}
          selectedStatuses={selectedStatuses}
          onToggleStatus={(status) => {
            setSelectedStatuses((prev) =>
              prev.includes(status)
                ? prev.filter((s) => s !== status)
                : [...prev, status]
            );
            setCurrentPage(1);
          }}
          onClearStatuses={() => {
            setSelectedStatuses([]);
            setCurrentPage(1);
          }}
          developerOptions={developerOptions}
          selectedDevelopers={selectedDevelopers}
          onToggleDeveloper={(developer) => {
            setSelectedDevelopers((prev) =>
              prev.includes(developer)
                ? prev.filter((d) => d !== developer)
                : [...prev, developer]
            );
            setCurrentPage(1);
          }}
          onClearDevelopers={() => {
            setSelectedDevelopers([]);
            setCurrentPage(1);
          }}
          showHeader={false}
          actionMode="icons"
          onActionClick={handleActionClick}
        />

        <ProjectTablePagination
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(rows) => {
            setRowsPerPage(rows);
            setCurrentPage(1);
          }}
          startIndex={pagination.startIndex}
          endIndex={pagination.endIndex}
          totalItems={pagination.totalItems}
          safePage={pagination.safePage}
          totalPages={pagination.totalPages}
          onPageChange={setCurrentPage}
        />
      </section>
    </OperationsLayout>
  );
};

export default ProjectsPage;

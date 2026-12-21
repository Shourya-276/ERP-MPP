import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Plus,
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import OperationsLayout from '@/features/operations/components/OperationsLayout';
import {
  SAMPLE_DEVELOPERS,
  SAMPLE_PROJECTS,
} from '@/features/operations/shared/operationsSampleData';
import {
  filterDeveloperProjects,
  getDeveloperProjectStatusOptions,
  paginateItems,
} from '@/features/operations/developers/filterDevelopers';
import type {
  DocumentStatus,
  ProjectStatus,
} from '@/features/operations/shared/types';

const STATUS_BADGE_STYLES: Record<ProjectStatus, string> = {
  'Under Construction': 'bg-amber-100 text-amber-800',
  'Near Possession': 'bg-blue-100 text-blue-700',
  Ready: 'bg-emerald-100 text-emerald-700',
};

const DOC_BADGE_STYLES: Record<DocumentStatus, string> = {
  Complete: 'bg-emerald-100 text-emerald-700',
  Partial: 'bg-amber-100 text-amber-800',
  Missing: 'bg-red-100 text-red-700',
};

const ROWS_PER_PAGE = 5;

const DeveloperProjectsPage = () => {
  const { developerId } = useParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatuses, setSelectedStatuses] = useState<ProjectStatus[]>(
    []
  );
  const [currentPage, setCurrentPage] = useState(1);

  const developer = SAMPLE_DEVELOPERS.find((d) => d.id === developerId);

  const developerProjects = useMemo(
    () => SAMPLE_PROJECTS.filter((p) => p.developerId === developerId),
    [developerId]
  );

  const statusOptions = useMemo(
    () => getDeveloperProjectStatusOptions(developerProjects),
    [developerProjects]
  );

  const filteredProjects = useMemo(
    () =>
      filterDeveloperProjects(developerProjects, searchQuery, selectedStatuses),
    [developerProjects, searchQuery, selectedStatuses]
  );

  const pagination = useMemo(
    () => paginateItems(filteredProjects, currentPage, ROWS_PER_PAGE),
    [filteredProjects, currentPage]
  );

  if (!developer) {
    return (
      <OperationsLayout>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center space-y-3">
          <h1 className="text-lg font-bold text-gray-900">
            Developer Not Found
          </h1>
          <p className="text-xs text-gray-500">
            The requested developer could not be found.
          </p>
          <button
            type="button"
            onClick={() => navigate('/operations/developers')}
            className="px-4 py-2 rounded-lg bg-[#60337C] text-white text-xs font-semibold hover:bg-[#60337C] transition-colors"
          >
            Back to Developers
          </button>
        </div>
      </OperationsLayout>
    );
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleToggleStatus = (status: ProjectStatus) => {
    setSelectedStatuses((prev) =>
      prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]
    );
    setCurrentPage(1);
  };

  const handleClearStatuses = () => {
    setSelectedStatuses([]);
    setCurrentPage(1);
  };

  const statusLabel =
    selectedStatuses.length === 0
      ? 'All Status'
      : selectedStatuses.length === 1
        ? selectedStatuses[0]
        : `${selectedStatuses.length} Statuses`;

  return (
    <OperationsLayout>
      <div className="text-xs font-medium text-gray-500 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => navigate('/operations/developers')}
          className="hover:text-[#60337C] transition-colors"
        >
          Developers
        </button>
        <span>&gt;</span>
        <button
          type="button"
          onClick={() => navigate('/operations/developers')}
          className="hover:text-[#60337C] transition-colors"
        >
          Developer List
        </button>
        <span>&gt;</span>
        <span className="text-[#60337C] font-semibold">{developer.name}</span>
      </div>

      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-[#1a1a1a]">
              {developer.name} - Projects
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              All projects associated with this developer
            </p>
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#60337C] text-white text-xs font-semibold hover:bg-[#60337C] transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Project</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
              type="text"
              aria-label="Search project name"
              placeholder="Search project name"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full h-9 pl-9 pr-3 rounded-lg border border-gray-200 bg-white text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                aria-label="Filter by status"
                className="h-9 px-3 rounded-lg border border-gray-200 bg-white text-xs font-medium text-gray-700 inline-flex items-center justify-between gap-3 min-w-[140px] hover:bg-gray-50"
              >
                <span className="truncate">{statusLabel}</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400 shrink-0" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuCheckboxItem
                checked={selectedStatuses.length === 0}
                onCheckedChange={handleClearStatuses}
              >
                All Status
              </DropdownMenuCheckboxItem>
              {statusOptions.map((status) => (
                <DropdownMenuCheckboxItem
                  key={status}
                  checked={selectedStatuses.includes(status)}
                  onCheckedChange={() => handleToggleStatus(status)}
                >
                  {status}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left min-w-[780px]">
            <thead>
              <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-600">
                <th className="py-3 pr-3">Project Name</th>
                <th className="py-3 px-3">Location</th>
                <th className="py-3 px-3 text-center">Units</th>
                <th className="py-3 px-3 text-center">Config Types</th>
                <th className="py-3 px-3">Possession</th>
                <th className="py-3 px-3 text-center">Status</th>
                <th className="py-3 pl-3 text-center">Documents</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {pagination.items.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-gray-500">
                    {developerProjects.length === 0
                      ? 'No projects found for this developer.'
                      : 'No projects match the current search or filter.'}
                  </td>
                </tr>
              ) : (
                pagination.items.map((project) => (
                  <tr
                    key={project.id}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="py-3.5 pr-3">
                      <div className="font-semibold text-gray-900">
                        {project.name}
                      </div>
                      <div className="text-[11px] text-gray-400">
                        {project.towersLabel}
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-gray-600">
                      {project.location}
                    </td>
                    <td className="py-3.5 px-3 text-center font-bold text-gray-900">
                      {project.units}
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex flex-col items-center gap-1">
                        {project.configTypes.map((cfg) => (
                          <span
                            key={cfg}
                            className="px-2 py-0.5 rounded bg-purple-50 text-[#7C3AED] text-[10px] font-semibold"
                          >
                            {cfg}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-gray-700 whitespace-nowrap">
                      {project.possession}
                    </td>
                    <td className="py-3.5 px-3 text-center">
                      <span
                        className={cn(
                          'inline-block px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap',
                          STATUS_BADGE_STYLES[project.status]
                        )}
                      >
                        {project.status}
                      </span>
                    </td>
                    <td className="py-3.5 pl-3 text-center">
                      <span
                        className={cn(
                          'inline-block px-2.5 py-1 rounded-md text-[11px] font-semibold',
                          DOC_BADGE_STYLES[project.documents]
                        )}
                      >
                        {project.documents}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <span>
            {pagination.totalItems === 0
              ? 'Showing 0 of 0 projects'
              : `Showing ${pagination.startIndex} to ${pagination.endIndex} of ${pagination.totalItems} projects`}
          </span>

          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Previous page"
              disabled={pagination.safePage <= 1 || pagination.totalItems === 0}
              onClick={() => setCurrentPage(pagination.safePage - 1)}
              className="w-7 h-7 rounded-md border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="w-7 h-7 rounded-md bg-[#60337C] text-white font-bold flex items-center justify-center">
              {pagination.safePage}
            </span>
            <button
              type="button"
              aria-label="Next page"
              disabled={
                pagination.safePage >= pagination.totalPages ||
                pagination.totalItems === 0
              }
              onClick={() => setCurrentPage(pagination.safePage + 1)}
              className="w-7 h-7 rounded-md border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </OperationsLayout>
  );
};

export default DeveloperProjectsPage;

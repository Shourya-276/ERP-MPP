import {
  SlidersHorizontal,
  Download,
  Search,
  ChevronDown,
  Pencil,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import type { DocumentStatus, ProjectRow, ProjectStatus } from './types';

interface ProjectListTableProps {
  items: ProjectRow[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  statusOptions: ProjectStatus[];
  selectedStatuses: ProjectStatus[];
  onToggleStatus: (status: ProjectStatus) => void;
  onClearStatuses: () => void;
  developerOptions: string[];
  selectedDevelopers: string[];
  onToggleDeveloper: (developer: string) => void;
  onClearDevelopers: () => void;
}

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

const ProjectListTable = ({
  items,
  searchQuery,
  onSearchChange,
  statusOptions,
  selectedStatuses,
  onToggleStatus,
  onClearStatuses,
  developerOptions,
  selectedDevelopers,
  onToggleDeveloper,
  onClearDevelopers,
}: ProjectListTableProps) => {
  const statusLabel =
    selectedStatuses.length === 0
      ? 'All Status'
      : selectedStatuses.length === 1
        ? selectedStatuses[0]
        : `${selectedStatuses.length} Statuses`;

  const developerLabel =
    selectedDevelopers.length === 0
      ? 'All Developers'
      : selectedDevelopers.length === 1
        ? selectedDevelopers[0]
        : `${selectedDevelopers.length} Developers`;

  return (
    <div className="p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-bold text-[#1a1a1a]">Project List</h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filter</span>
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EDE3F5] text-xs font-semibold text-[#4A1D59] hover:bg-[#E2D2F0] transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          <input
            type="text"
            aria-label="Search project name"
            placeholder="Search project name"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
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
              onCheckedChange={onClearStatuses}
            >
              All Status
            </DropdownMenuCheckboxItem>
            {statusOptions.map((status) => (
              <DropdownMenuCheckboxItem
                key={status}
                checked={selectedStatuses.includes(status)}
                onCheckedChange={() => onToggleStatus(status)}
              >
                {status}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Filter by developer"
              className="h-9 px-3 rounded-lg border border-gray-200 bg-white text-xs font-medium text-gray-700 inline-flex items-center justify-between gap-3 min-w-[160px] hover:bg-gray-50"
            >
              <span className="truncate">{developerLabel}</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400 shrink-0" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuCheckboxItem
              checked={selectedDevelopers.length === 0}
              onCheckedChange={onClearDevelopers}
            >
              All Developers
            </DropdownMenuCheckboxItem>
            {developerOptions.map((developer) => (
              <DropdownMenuCheckboxItem
                key={developer}
                checked={selectedDevelopers.includes(developer)}
                onCheckedChange={() => onToggleDeveloper(developer)}
              >
                {developer}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left min-w-[960px]">
          <thead>
            <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-600">
              <th className="py-3 pr-3">Project Name</th>
              <th className="py-3 px-3">Developer</th>
              <th className="py-3 px-3">Location</th>
              <th className="py-3 px-3 text-center">Towers</th>
              <th className="py-3 px-3 text-center">Units</th>
              <th className="py-3 px-3 text-center">Config Types</th>
              <th className="py-3 px-3">Possession</th>
              <th className="py-3 px-3 text-center">Status</th>
              <th className="py-3 px-3 text-center">Documents</th>
              <th className="py-3 px-3">Last Updated</th>
              <th className="py-3 pl-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {items.length === 0 ? (
              <tr>
                <td colSpan={11} className="py-10 text-center text-gray-500">
                  No projects match the current search or filters.
                </td>
              </tr>
            ) : (
              items.map((project) => (
                <tr key={project.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 pr-3">
                    <div className="font-semibold text-gray-900">{project.name}</div>
                    {project.towersLabel && (
                      <div className="text-[11px] text-gray-400">{project.towersLabel}</div>
                    )}
                  </td>
                  <td className="py-3.5 px-3">
                    <span className="inline-block px-2.5 py-1 rounded-md bg-purple-50 text-[#7C3AED] text-[11px] font-medium">
                      {project.developer}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-gray-600">{project.location}</td>
                  <td className="py-3.5 px-3 text-center">
                    <span className="inline-flex items-center justify-center w-7 h-6 rounded-md bg-blue-50 text-blue-600 font-bold">
                      {project.towers}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-center">
                    <span className="inline-flex items-center justify-center px-2 h-6 rounded-md bg-teal-50 text-teal-700 font-bold">
                      {project.units}
                    </span>
                  </td>
                  <td className="py-3.5 px-3">
                    <div className="flex flex-col items-center gap-1">
                      {project.configTypes.map((cfg) => (
                        <span
                          key={cfg}
                          className="px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-[10px] font-semibold"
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
                  <td className="py-3.5 px-3 text-center">
                    <span
                      className={cn(
                        'inline-block px-2.5 py-1 rounded-md text-[11px] font-semibold',
                        DOC_BADGE_STYLES[project.documents]
                      )}
                    >
                      {project.documents}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-gray-700 whitespace-nowrap">
                    {project.lastUpdated}
                  </td>
                  <td className="py-3.5 pl-3 text-right">
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 text-[#7C3AED] hover:text-[#4A1D59] font-semibold"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProjectListTable;

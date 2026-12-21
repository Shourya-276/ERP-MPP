import { ChevronDown, FilterIcon, Download, Search } from 'lucide-react';
import type { TeamEntityStatus } from '@/features/operations/teams/teamsTypes';

interface TeamMembersToolbarProps {
  searchQuery: string;
  onChangeSearch: (value: string) => void;
  projectFilter: string;
  onChangeProjectFilter: (value: string) => void;
  projectOptions: string[];
  statusFilter: 'All' | TeamEntityStatus;
  onChangeStatusFilter: (value: 'All' | TeamEntityStatus) => void;
  pageSize: number;
  onChangePageSize: (value: number) => void;
  onExportCsv: () => void;
}

const TeamMembersToolbar = ({
  searchQuery,
  onChangeSearch,
  projectFilter,
  onChangeProjectFilter,
  projectOptions,
  statusFilter,
  onChangeStatusFilter,
  pageSize,
  onChangePageSize,
  onExportCsv,
}: TeamMembersToolbarProps) => {
  return (
    <div className="p-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3">

      <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[260px]">

        {/* Search */}
        <div className="relative flex-1 max-w-xs min-w-[180px]">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onChangeSearch(e.target.value)}
            placeholder="Search member name..."
            className="w-full h-9 pl-9 pr-3 rounded-lg border border-gray-200 bg-white text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200"
          />
        </div>

        {/* Project Filter */}
        <div className="relative">
          <FilterIcon className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />

          <select
            aria-label="Filter by project"
            value={projectFilter}
            onChange={(e) => onChangeProjectFilter(e.target.value)}
            className="h-9 min-w-[150px] pl-10 pr-8 rounded-lg border border-gray-200 bg-[#F6F6F8] text-sm font-normal text-gray-900 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-200"
          >
            <option value="All">All Projects</option>

            {projectOptions.map((project) => (
              <option key={project} value={project}>
                {project}
              </option>
            ))}
          </select>

          <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Status Filter */}
        <div className="relative">
          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) =>
              onChangeStatusFilter(
                e.target.value as 'All' | TeamEntityStatus
              )
            }
            className="h-9 min-w-[134px] pl-3 pr-8 rounded-lg border border-gray-200 bg-[#F6F6F8] text-sm font-normal text-gray-900 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-200"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      <div className="flex items-center gap-2">

        {/* Export Button */}
        <button
          type="button"
          onClick={onExportCsv}
          className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-gray-200 bg-[#F9F2FD] hover:bg-[#D6C6E0] text-xs font-semibold text-[#60337C] transition-colors cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export</span>
        </button>

        {/* Rows Per Page */}
        <div className="relative">
          <select
            aria-label="Rows per page"
            value={pageSize}
            onChange={(e) =>
              onChangePageSize(Number(e.target.value))
            }
            className="h-9 pl-3 pr-8 rounded-lg border border-gray-200 bg-[#F6F6F8] text-sm font-normal text-gray-900 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-200"
          >
            <option value={10}>Show 10</option>
            <option value={25}>Show 25</option>
            <option value={50}>Show 50</option>
          </select>

          <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>
    </div>
  );
};

export default TeamMembersToolbar;
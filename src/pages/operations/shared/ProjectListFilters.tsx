import { Search, ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { ProjectStatus } from './types';

interface ProjectListFiltersProps {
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

const ProjectListFilters = ({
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
}: ProjectListFiltersProps) => {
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
  );
};

export default ProjectListFilters;

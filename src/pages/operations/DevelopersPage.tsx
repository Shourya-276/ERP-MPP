import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  List,
  Download,
  Plus,
  Search,
  ChevronDown,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import OperationsLayout from '@/features/operations/components/OperationsLayout';
import { SAMPLE_DEVELOPERS } from '@/features/operations/shared/operationsSampleData';
import {
  filterDevelopers,
  getDeveloperStatusOptions,
} from '@/features/operations/developers/filterDevelopers';
import type { DeveloperStatus } from '@/features/operations/shared/types';
import DeveloperListTable from '@/features/operations/developers/DeveloperListTable';
import DeveloperCardGrid from '@/features/operations/developers/DeveloperCardGrid';

const DevelopersPage = () => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'list' | 'card'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatuses, setSelectedStatuses] = useState<DeveloperStatus[]>([]);

  const statusOptions = useMemo(
    () => getDeveloperStatusOptions(SAMPLE_DEVELOPERS),
    []
  );

  const filteredDevelopers = useMemo(
    () => filterDevelopers(SAMPLE_DEVELOPERS, searchQuery, selectedStatuses),
    [searchQuery, selectedStatuses]
  );

  const handleToggleStatus = (status: DeveloperStatus) => {
    setSelectedStatuses((prev) =>
      prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]
    );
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
        <span>Developers</span>
        <span>&gt;</span>
        <span className="text-[#60337C] font-semibold">Developer List</span>
      </div>

      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-[#1a1a1a]">Developers</h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Manage developers registered
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center rounded-lg border border-gray-200 bg-gray-50 p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('card')}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors',
                  viewMode === 'card'
                    ? 'bg-white text-[#60337C] shadow-2xs'
                    : 'text-gray-600 hover:text-gray-900'
                )}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Card View</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors',
                  viewMode === 'list'
                    ? 'bg-white text-[#60337C] shadow-2xs'
                    : 'text-gray-600 hover:text-gray-900'
                )}
              >
                <List className="w-3.5 h-3.5" />
                <span>List View</span>
              </button>
            </div>

            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/operations/developers/add')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#60337C] text-white text-xs font-semibold hover:bg-[#60337C] transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Developer</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
              type="text"
              aria-label="Search Developer Name"
              placeholder="Search Developer Name"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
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
                onCheckedChange={() => setSelectedStatuses([])}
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

        {viewMode === 'list' ? (
          <DeveloperListTable
            developers={filteredDevelopers}
            onViewProjects={(id) => navigate(`/operations/developers/${id}/projects`)}
          />
        ) : (
          <DeveloperCardGrid
            developers={filteredDevelopers}
            onViewProjects={(id) => navigate(`/operations/developers/${id}/projects`)}
          />
        )}
      </section>
    </OperationsLayout>
  );
};

export default DevelopersPage;

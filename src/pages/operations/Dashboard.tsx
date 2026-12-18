import { useMemo, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import {
  buildSummaryCards,
  getProjectsWithDevelopers,
} from '@/features/operations/shared/operationsSampleData';
import {
  filterProjects,
  getDeveloperOptions,
  getStatusOptions,
  paginateProjects,
} from '@/features/operations/dashboard/filterProjects';
import type { ProjectStatus } from '@/features/operations/shared/types';
import OperationsLayout from '@/features/operations/components/OperationsLayout';
import WelcomeBanner from '@/features/operations/dashboard/WelcomeBanner';
import MonthCalendar from '@/features/operations/dashboard/MonthCalendar';
import PeriodPills from '@/features/operations/dashboard/PeriodPills';
import SummaryCards from '@/features/operations/dashboard/SummaryCards';
import ProjectListTable from '@/features/operations/shared/ProjectListTable';
import ProjectTablePagination from '@/features/operations/shared/ProjectTablePagination';

const OperationsDashboard = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatuses, setSelectedStatuses] = useState<ProjectStatus[]>([]);
  const [selectedDevelopers, setSelectedDevelopers] = useState<string[]>([]);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const allProjects = useMemo(() => getProjectsWithDevelopers(), []);
  const summaryCards = useMemo(() => buildSummaryCards(), []);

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

  const handleToggleDeveloper = (developer: string) => {
    setSelectedDevelopers((prev) =>
      prev.includes(developer)
        ? prev.filter((d) => d !== developer)
        : [...prev, developer]
    );
    setCurrentPage(1);
  };

  const handleClearDevelopers = () => {
    setSelectedDevelopers([]);
    setCurrentPage(1);
  };

  const handleRowsPerPageChange = (rows: number) => {
    setRowsPerPage(rows);
    setCurrentPage(1);
  };

  return (
    <OperationsLayout>
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-8 space-y-4">
          <WelcomeBanner userName={user?.name} />
          <PeriodPills />
        </div>
        <div className="xl:col-span-4">
          <MonthCalendar />
        </div>
      </div>

      <SummaryCards cards={summaryCards} />

      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <ProjectListTable
          items={pagination.items}
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          statusOptions={statusOptions}
          selectedStatuses={selectedStatuses}
          onToggleStatus={handleToggleStatus}
          onClearStatuses={handleClearStatuses}
          developerOptions={developerOptions}
          selectedDevelopers={selectedDevelopers}
          onToggleDeveloper={handleToggleDeveloper}
          onClearDevelopers={handleClearDevelopers}
        />
        <ProjectTablePagination
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleRowsPerPageChange}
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

export default OperationsDashboard;

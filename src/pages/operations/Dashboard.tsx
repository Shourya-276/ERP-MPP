import { useMemo, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { SAMPLE_PROJECTS, SUMMARY_CARDS } from './dashboard/projectSampleData';
import {
  filterProjects,
  getDeveloperOptions,
  getStatusOptions,
  paginateProjects,
} from './dashboard/filterProjects';
import type { ProjectStatus } from './dashboard/types';
import OpHeader from './dashboard/OpHeader';
import OpSidebar from './dashboard/OpSidebar';
import WelcomeBanner from './dashboard/WelcomeBanner';
import MonthCalendar from './dashboard/MonthCalendar';
import PeriodPills from './dashboard/PeriodPills';
import SummaryCards from './dashboard/SummaryCards';
import ProjectListTable from './dashboard/ProjectListTable';
import ProjectTablePagination from './dashboard/ProjectTablePagination';

const OperationsDashboard = () => {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatuses, setSelectedStatuses] = useState<ProjectStatus[]>([]);
  const [selectedDevelopers, setSelectedDevelopers] = useState<string[]>([]);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const statusOptions = useMemo(() => getStatusOptions(SAMPLE_PROJECTS), []);
  const developerOptions = useMemo(() => getDeveloperOptions(SAMPLE_PROJECTS), []);

  const filteredProjects = useMemo(
    () =>
      filterProjects(
        SAMPLE_PROJECTS,
        searchQuery,
        selectedStatuses,
        selectedDevelopers
      ),
    [searchQuery, selectedStatuses, selectedDevelopers]
  );

  const pagination = useMemo(
    () => paginateProjects(filteredProjects, currentPage, rowsPerPage),
    [filteredProjects, currentPage, rowsPerPage]
  );

  if (isLoading) {
    return null;
  }

  if (!isAuthenticated || user?.role !== 'OPERATIONS') {
    return <Navigate to="/" replace />;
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
    <div className="min-h-screen bg-[#F5F6FA] flex flex-col">
      <OpHeader userName={user?.name} />

      <div className="flex flex-1 min-h-0">
        <OpSidebar
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
          onLogout={logout}
        />

        <main className="flex-1 min-w-0 p-4 sm:p-6 space-y-5 overflow-y-auto">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            <div className="xl:col-span-8 space-y-4">
              <WelcomeBanner userName={user?.name} />
              <PeriodPills />
            </div>
            <div className="xl:col-span-4">
              <MonthCalendar />
            </div>
          </div>

          <SummaryCards cards={SUMMARY_CARDS} />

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
        </main>
      </div>
    </div>
  );
};

export default OperationsDashboard;

import type { ProjectStatus, ProjectWithDeveloper } from '@/features/operations/shared/types';

export function getStatusOptions(projects: ProjectWithDeveloper[]): ProjectStatus[] {
  return Array.from(new Set(projects.map((p) => p.status)));
}

export function getDeveloperOptions(projects: ProjectWithDeveloper[]): string[] {
  return Array.from(new Set(projects.map((p) => p.developer)));
}

export function filterProjects(
  projects: ProjectWithDeveloper[],
  searchQuery: string,
  selectedStatuses: ProjectStatus[],
  selectedDevelopers: string[]
): ProjectWithDeveloper[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesSearch =
      normalizedQuery.length === 0 ||
      project.name.toLowerCase().includes(normalizedQuery);

    const matchesStatus =
      selectedStatuses.length === 0 ||
      selectedStatuses.includes(project.status);

    const matchesDeveloper =
      selectedDevelopers.length === 0 ||
      selectedDevelopers.includes(project.developer);

    return matchesSearch && matchesStatus && matchesDeveloper;
  });
}

export function paginateProjects(
  projects: ProjectWithDeveloper[],
  currentPage: number,
  rowsPerPage: number
): {
  items: ProjectWithDeveloper[];
  totalItems: number;
  totalPages: number;
  safePage: number;
  startIndex: number;
  endIndex: number;
} {
  const totalItems = projects.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / rowsPerPage));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startOffset = (safePage - 1) * rowsPerPage;
  const items = projects.slice(startOffset, startOffset + rowsPerPage);

  return {
    items,
    totalItems,
    totalPages,
    safePage,
    startIndex: totalItems === 0 ? 0 : startOffset + 1,
    endIndex: totalItems === 0 ? 0 : startOffset + items.length,
  };
}

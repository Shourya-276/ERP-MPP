import type {
  DeveloperItem,
  DeveloperProjectItem,
  DeveloperProjectStatus,
  DeveloperStatus,
} from './types';

export function getDeveloperStatusOptions(
  developers: DeveloperItem[]
): DeveloperStatus[] {
  return Array.from(new Set(developers.map((d) => d.status)));
}

export function filterDevelopers(
  developers: DeveloperItem[],
  searchQuery: string,
  selectedStatuses: DeveloperStatus[]
): DeveloperItem[] {
  const normalized = searchQuery.trim().toLowerCase();
  return developers.filter((dev) => {
    const matchesSearch =
      normalized.length === 0 || dev.name.toLowerCase().includes(normalized);
    const matchesStatus =
      selectedStatuses.length === 0 || selectedStatuses.includes(dev.status);
    return matchesSearch && matchesStatus;
  });
}

export function getDeveloperProjectCounts(
  developerId: string,
  projects: DeveloperProjectItem[]
): { totalProjects: number; activeProjects: number } {
  const devProjects = projects.filter((p) => p.developerId === developerId);
  const activeProjects = devProjects.filter(
    (p) => p.status === 'Under Construction' || p.status === 'Near Possession'
  ).length;
  return {
    totalProjects: devProjects.length,
    activeProjects,
  };
}

export function getDeveloperProjectStatusOptions(
  projects: DeveloperProjectItem[]
): DeveloperProjectStatus[] {
  return Array.from(new Set(projects.map((p) => p.status)));
}

export function filterDeveloperProjects(
  projects: DeveloperProjectItem[],
  searchQuery: string,
  selectedStatuses: DeveloperProjectStatus[]
): DeveloperProjectItem[] {
  const normalized = searchQuery.trim().toLowerCase();
  return projects.filter((project) => {
    const matchesSearch =
      normalized.length === 0 || project.name.toLowerCase().includes(normalized);
    const matchesStatus =
      selectedStatuses.length === 0 || selectedStatuses.includes(project.status);
    return matchesSearch && matchesStatus;
  });
}

export function paginateItems<T>(
  items: T[],
  currentPage: number,
  rowsPerPage: number
): {
  items: T[];
  totalItems: number;
  totalPages: number;
  safePage: number;
  startIndex: number;
  endIndex: number;
} {
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / rowsPerPage));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startOffset = (safePage - 1) * rowsPerPage;
  const paged = items.slice(startOffset, startOffset + rowsPerPage);

  return {
    items: paged,
    totalItems,
    totalPages,
    safePage,
    startIndex: totalItems === 0 ? 0 : startOffset + 1,
    endIndex: totalItems === 0 ? 0 : startOffset + paged.length,
  };
}

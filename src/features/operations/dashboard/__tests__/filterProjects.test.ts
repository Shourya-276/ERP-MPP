import { describe, it, expect } from 'vitest';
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

describe('operations dashboard project filtering and pagination', () => {
  const allProjects = getProjectsWithDevelopers();

  it('calculates summary card totals from shared sample data', () => {
    const cards = buildSummaryCards();
    const projectsCard = cards.find((c) => c.id === 'projects');
    const developersCard = cards.find((c) => c.id === 'developers');

    expect(projectsCard).toMatchObject({
      approved: 5,
      pending: 3,
      unapproved: 2,
    });
    expect(developersCard).toMatchObject({
      approved: 2,
      pending: 7,
      unapproved: 2,
    });
  });

  it('derives unique status and developer options from shared data', () => {
    expect(getStatusOptions(allProjects)).toEqual([
      'Under Construction',
      'Near Possession',
      'Ready',
    ]);
    expect(getDeveloperOptions(allProjects)).toHaveLength(6);
  });

  it('returns all projects when search and filters are empty', () => {
    const result = filterProjects(allProjects, '', [], []);
    expect(result).toHaveLength(10);
  });

  it('filters by project name, status, and developer', () => {
    expect(filterProjects(allProjects, 'swastik', [], [])).toHaveLength(2);
    expect(filterProjects(allProjects, '', ['Ready'], [])).toHaveLength(2);
    expect(
      filterProjects(allProjects, '', ['Under Construction'], ['Skyline Builders'])
    ).toHaveLength(1);
    expect(filterProjects(allProjects, 'nonexistent', [], [])).toHaveLength(0);
  });

  it('calculates pagination ranges and page bounds from actual rows', () => {
    const page1 = paginateProjects(allProjects, 1, 5);
    expect(page1.startIndex).toBe(1);
    expect(page1.endIndex).toBe(5);
    expect(page1.totalItems).toBe(10);
    expect(page1.totalPages).toBe(2);

    const empty = paginateProjects([], 2, 5);
    expect(empty.startIndex).toBe(0);
    expect(empty.endIndex).toBe(0);
    expect(empty.totalItems).toBe(0);
    expect(empty.safePage).toBe(1);
  });
});

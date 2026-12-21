import { describe, it, expect } from 'vitest';
import {
  SAMPLE_DEVELOPERS,
  SAMPLE_PROJECTS,
} from '@/features/operations/shared/operationsSampleData';
import {
  filterDeveloperProjects,
  filterDevelopers,
  getDeveloperProjectCounts,
  getDeveloperProjectStatusOptions,
  getDeveloperStatusOptions,
  paginateItems,
} from '@/features/operations/developers/filterDevelopers';

describe('operations developers filtering and pagination', () => {
  it('derives developer status options and filters developers by name and status', () => {
    expect(getDeveloperStatusOptions(SAMPLE_DEVELOPERS)).toEqual([
      'Approved',
      'Approval Pending',
      'Unapproved',
    ]);
    expect(filterDevelopers(SAMPLE_DEVELOPERS, '', [])).toHaveLength(11);
    expect(filterDevelopers(SAMPLE_DEVELOPERS, 'lodha', [])).toHaveLength(1);
    expect(
      filterDevelopers(SAMPLE_DEVELOPERS, '', ['Approval Pending'])
    ).toHaveLength(7);
    expect(filterDevelopers(SAMPLE_DEVELOPERS, 'unknown', [])).toHaveLength(0);
  });

  it('calculates total and active project counts per developer', () => {
    expect(
      getDeveloperProjectCounts('lodha-group', SAMPLE_PROJECTS)
    ).toEqual({
      totalProjects: 5,
      activeProjects: 4,
    });
    expect(
      getDeveloperProjectCounts('godrej-properties', SAMPLE_PROJECTS)
    ).toEqual({
      totalProjects: 0,
      activeProjects: 0,
    });
  });

  it('filters and paginates developer projects', () => {
    const lodhaProjects = SAMPLE_PROJECTS.filter(
      (p) => p.developerId === 'lodha-group'
    );
    expect(getDeveloperProjectStatusOptions(lodhaProjects)).toEqual([
      'Under Construction',
      'Near Possession',
      'Ready',
    ]);
    expect(filterDeveloperProjects(lodhaProjects, 'park', [])).toHaveLength(1);
    expect(
      filterDeveloperProjects(lodhaProjects, '', ['Near Possession'])
    ).toHaveLength(2);

    const page = paginateItems(lodhaProjects, 1, 5);
    expect(page.startIndex).toBe(1);
    expect(page.endIndex).toBe(5);
    expect(page.totalItems).toBe(5);
  });
});

import { describe, it, expect } from 'vitest';
import { SAMPLE_PROJECTS } from '../projectSampleData';
import {
  filterProjects,
  getDeveloperOptions,
  getStatusOptions,
  paginateProjects,
} from '../filterProjects';

describe('operations dashboard project filtering and pagination', () => {
  it('derives unique status and developer options from sample data', () => {
    expect(getStatusOptions(SAMPLE_PROJECTS)).toEqual([
      'Under Construction',
      'Near Possession',
      'Ready',
    ]);
    expect(getDeveloperOptions(SAMPLE_PROJECTS)).toEqual([
      'Megaplex Developers',
      'Prime Constructions Ltd.',
      'Urban Developers',
      'Skyline Builders',
      'Green Developers',
    ]);
  });

  it('returns all projects when search and filters are empty', () => {
    const result = filterProjects(SAMPLE_PROJECTS, '', [], []);
    expect(result).toHaveLength(5);
  });

  it('filters by project name, status, and developer', () => {
    expect(filterProjects(SAMPLE_PROJECTS, 'swastik', [], [])).toHaveLength(2);
    expect(filterProjects(SAMPLE_PROJECTS, '', ['Ready'], [])).toHaveLength(1);
    expect(
      filterProjects(SAMPLE_PROJECTS, '', ['Under Construction'], ['Skyline Builders'])
    ).toHaveLength(1);
    expect(filterProjects(SAMPLE_PROJECTS, 'nonexistent', [], [])).toHaveLength(0);
  });

  it('calculates pagination ranges and page bounds from actual rows', () => {
    const page1 = paginateProjects(SAMPLE_PROJECTS, 1, 5);
    expect(page1.startIndex).toBe(1);
    expect(page1.endIndex).toBe(5);
    expect(page1.totalItems).toBe(5);
    expect(page1.totalPages).toBe(1);

    const empty = paginateProjects([], 2, 5);
    expect(empty.startIndex).toBe(0);
    expect(empty.endIndex).toBe(0);
    expect(empty.totalItems).toBe(0);
    expect(empty.safePage).toBe(1);
  });
});

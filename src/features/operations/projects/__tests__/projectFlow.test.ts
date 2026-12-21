import { describe, it, expect } from 'vitest';
import {
  PROJECT_SECTIONS,
  getAdjacentSectionIndex,
} from '@/features/operations/projects/projectSections';

describe('operations project section navigation', () => {
  it('defines all 10 Core Configuration sections in order', () => {
    expect(PROJECT_SECTIONS).toHaveLength(10);
    expect(PROJECT_SECTIONS[0].title).toBe('Project Basic Information');
    expect(PROJECT_SECTIONS[9].title).toBe('Upload Documents');
  });

  it('clamps previous and next navigation at the first and last sections', () => {
    expect(getAdjacentSectionIndex(0, 'prev')).toBe(0);
    expect(getAdjacentSectionIndex(0, 'next')).toBe(1);
    expect(getAdjacentSectionIndex(9, 'next')).toBe(9);
    expect(getAdjacentSectionIndex(9, 'prev')).toBe(8);
  });
});

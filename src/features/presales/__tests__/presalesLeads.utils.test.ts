import { describe, expect, it } from 'vitest';
import {
  EMPTY_LEAD_FILTERS,
  INITIAL_PRESALES_LEADS,
} from '@/features/presales/constants/presalesLeads.constants';
import {
  buildLeadsCsv,
  filterPreSalesLeads,
  parseCsvToLeads,
} from '@/features/presales/utils/presalesLeads.utils';

describe('Pre-Sales Leads utilities', () => {
  it('filters leads by status tab and search query', () => {
    const hotLeads = filterPreSalesLeads(
      INITIAL_PRESALES_LEADS,
      'hot',
      '',
      EMPTY_LEAD_FILTERS
    );
    expect(hotLeads.every((l) => l.status === 'Hot')).toBe(true);
    expect(hotLeads.length).toBeGreaterThan(0);

    const anitaSearch = filterPreSalesLeads(
      INITIAL_PRESALES_LEADS,
      'all',
      'anita',
      EMPTY_LEAD_FILTERS
    );
    expect(anitaSearch).toHaveLength(1);
    expect(anitaSearch[0].id).toBe('LD-2402');
  });

  it('filters leads by Location, Age, Source, and Budget criteria', () => {
    const filtered = filterPreSalesLeads(INITIAL_PRESALES_LEADS, 'all', '', {
      location: 'Vikhroli',
      age: '26 to 35',
      source: 'Marketing',
      budget: '71 lacs - 80 lacs',
    });
    expect(filtered).toHaveLength(1);
    expect(filtered[0].id).toBe('LD-2401');
  });

  it('exports and imports CSV lead rows', () => {
    const csv = buildLeadsCsv(INITIAL_PRESALES_LEADS.slice(0, 2));
    expect(csv.split('\n')).toHaveLength(3);

    const imported = parseCsvToLeads(csv, 10);
    expect(imported).toHaveLength(2);
    expect(imported[0].leadName).toBe('Rahul Sharma');
  });
});

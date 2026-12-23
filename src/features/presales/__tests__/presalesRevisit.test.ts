import { describe, expect, it } from 'vitest';
import { EMPTY_LEAD_FILTERS } from '../constants/presalesLeads.constants';
import { INITIAL_PRESALES_REVISITS } from '../constants/presalesRevisit.constants';
import {
  buildRevisitsCsv,
  filterRevisits,
  toRevisitPreviewLead,
} from '../utils/presalesRevisit.utils';

describe('Pre-Sales Revisit Table utilities', () => {
  it('filters revisit records by tab and search query', () => {
    const teamLeads = filterRevisits(
      INITIAL_PRESALES_REVISITS,
      'team-leads',
      '',
      EMPTY_LEAD_FILTERS
    );
    expect(teamLeads.length).toBeGreaterThan(0);
    expect(teamLeads.every((r) => r.category === 'team-leads')).toBe(true);

    const anitaSearch = filterRevisits(
      INITIAL_PRESALES_REVISITS,
      'all',
      'anita',
      EMPTY_LEAD_FILTERS
    );
    expect(anitaSearch).toHaveLength(1);
    expect(anitaSearch[0].clientName).toBe('Anita Desai');
  });

  it('filters revisit records by Location, Age, Source, and Budget', () => {
    const filtered = filterRevisits(INITIAL_PRESALES_REVISITS, 'all', '', {
      location: 'Vikhroli',
      age: '18 to 25',
      source: 'Marketing',
      budget: '71 lacs - 80 lacs',
    });
    expect(filtered.map((r) => r.id)).toEqual(['RV-13123', 'RV-13128']);
  });

  it('exports revisit records as CSV rows', () => {
    const csv = buildRevisitsCsv(INITIAL_PRESALES_REVISITS.slice(0, 2));
    expect(csv.split('\n')).toHaveLength(3);
    expect(csv).toContain('Revisit Date');
    expect(csv).toContain('Not Booked');
  });

  it('maps a revisit record to PreviewLead payload', () => {
    const sample = INITIAL_PRESALES_REVISITS[0];
    const preview = toRevisitPreviewLead(sample);
    expect(preview.id).toBe(sample.srNo);
    expect(preview.name).toBe(sample.clientName);
    expect(preview.phone).toBe(sample.contactNumber);
    expect(preview.status).toBe(sample.status);
  });
});

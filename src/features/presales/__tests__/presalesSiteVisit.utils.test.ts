import { describe, expect, it } from 'vitest';
import {
  EMPTY_SITE_VISIT_FILTERS,
  INITIAL_PRESALES_SITE_VISITS,
} from '@/features/presales/constants/presalesSiteVisit.constants';
import {
  buildSiteVisitsCsv,
  filterSiteVisits,
  toSiteVisitPreviewLead,
} from '@/features/presales/utils/presalesSiteVisit.utils';

describe('Pre-Sales Site Visit utilities', () => {
  it('filters site visits by Ready To revisit tab and search query', () => {
    const revisitOnly = filterSiteVisits(
      INITIAL_PRESALES_SITE_VISITS,
      'ready-to-revisit',
      '',
      EMPTY_SITE_VISIT_FILTERS
    );
    expect(revisitOnly.length).toBeGreaterThan(0);
    expect(
      revisitOnly.every((item) => item.status === 'Ready To ReVisit')
    ).toBe(true);

    const searchAnita = filterSiteVisits(
      INITIAL_PRESALES_SITE_VISITS,
      'all',
      'anita',
      EMPTY_SITE_VISIT_FILTERS
    );
    expect(searchAnita).toHaveLength(1);
    expect(searchAnita[0].id).toBe('LD-2402');
  });

  it('supports multi-select filters across Location, Age, Source, Budget, and Executive', () => {
    const filtered = filterSiteVisits(INITIAL_PRESALES_SITE_VISITS, 'all', '', {
      location: ['Vikhroli', 'Chembur'],
      age: ['18 to 25'],
      source: ['Marketing', 'Developer Reference'],
      budget: ['71 lacs - 80 lacs', '90 lacs - 1 Cr'],
      executive: ['Priya Shah'],
    });

    expect(filtered.map((item) => item.id)).toEqual(['LD-2401', 'LD-2406']);
  });

  it('exports site visits as CSV rows', () => {
    const csv = buildSiteVisitsCsv(INITIAL_PRESALES_SITE_VISITS.slice(0, 2));
    expect(csv.split('\n')).toHaveLength(3);
    expect(csv).toContain('Sch. Visit');
    expect(csv).toContain('Requirements');
  });

  it('maps a site visit record to PreviewLead payload', () => {
    const sample = INITIAL_PRESALES_SITE_VISITS[0];
    const preview = toSiteVisitPreviewLead(sample);
    expect(preview.id).toBe(sample.srNo);
    expect(preview.name).toBe(sample.leadName);
    expect(preview.phone).toBe(sample.contactNo);
    expect(preview.status).toBe(sample.status);
  });
});

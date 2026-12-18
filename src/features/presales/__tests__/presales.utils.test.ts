import { describe, expect, it } from 'vitest';
import { DEFAULT_PRESALES_DATA } from '@/features/presales/constants/presales.constants';
import { fetchPreSalesDashboardData } from '@/features/presales/services/presales.service';
import {
  clampPercentage,
  filterLeadSourceGroups,
  getProjectContextById,
  getTimeGreeting,
} from '@/features/presales/utils/presales.utils';

describe('Pre-Sales dashboard utilities and service', () => {
  it('returns greeting based on time of day', () => {
    expect(getTimeGreeting(new Date('2026-12-17T09:00:00'))).toBe('Good Morning');
    expect(getTimeGreeting(new Date('2026-12-17T14:00:00'))).toBe('Good Afternoon');
    expect(getTimeGreeting(new Date('2026-12-17T19:00:00'))).toBe('Good Evening');
  });

  it('clamps percentage safely between 0 and 100', () => {
    expect(clampPercentage(55.4)).toBe(55);
    expect(clampPercentage(-12)).toBe(0);
    expect(clampPercentage(135)).toBe(100);
    expect(clampPercentage(Number.NaN)).toBe(0);
  });

  it('resolves fallback project context and filters lead sources', () => {
    expect(getProjectContextById('unknown-id').projectName).toBe('Swastik Legacy');

    const filtered = filterLeadSourceGroups(DEFAULT_PRESALES_DATA.leadsBySource, '99acres');
    expect(filtered).toHaveLength(1);
    expect(filtered[0].items[0].name).toBe('99acres');
  });

  it('returns default metrics for This Month Chembur context', async () => {
    const data = await fetchPreSalesDashboardData({
      contextId: 'chembur-swastik-legacy',
      datePreset: 'This Month',
      searchQuery: '',
    });
    expect(data.kpis.find((k) => k.id === 'total-leads')?.value).toBe('440');
    expect(data.target.percentage).toBe(55);
  });
});

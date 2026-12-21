import { describe, expect, it } from 'vitest';
import {
  DEFAULT_PRESALES_REPORT,
  getFilteredReportData,
} from '@/features/presales/constants/presalesReports.constants';

describe('Pre-Sales Report dataset helpers', () => {
  it('returns the default Figma report dataset for default filters', () => {
    const data = getFilteredReportData(
      'vighnharta-aaradhya',
      'blissful-1rk',
      'facebook',
      'This Month'
    );
    expect(data).toBe(DEFAULT_PRESALES_REPORT);
    expect(data.totalLeads).toBe(151);
    expect(data.siteVisitExecution.totalValue).toBe(39);
    expect(data.leadEngagement.totalValue).toBe(52);
  });

  it('scales funnel and donut counts when campaign or platform changes', () => {
    const scaled = getFilteredReportData(
      'swastik-legacy',
      'smart-2bhk',
      'google-ads',
      'Last 7 Days'
    );
    expect(scaled.totalLeads).toBeLessThan(DEFAULT_PRESALES_REPORT.totalLeads);
    expect(scaled.funnel[0].value).toBeLessThan(151);
  });
});

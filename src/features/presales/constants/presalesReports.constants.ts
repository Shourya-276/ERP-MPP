import type { DatePreset } from '@/components/common/DateFilterDropdown';
import type {
  PreSalesReportData,
  ReportOption,
} from '@/features/presales/types/presalesReports.types';
import { scaleCount } from '@/features/presales/utils/presales.utils';

export const REPORT_PROJECTS: ReportOption[] = [
  { id: 'vighnharta-aaradhya', label: 'Vighnharta Aaradhya', factor: 1 },
  { id: 'swastik-legacy', label: 'Swastik Legacy', factor: 0.85 },
  { id: 'skyline-residency', label: 'Skyline Residency', factor: 0.72 },
];

export const REPORT_CAMPAIGNS: ReportOption[] = [
  { id: 'blissful-1rk', label: 'Blissful 1RK – ₹46 Lac', factor: 1 },
  { id: 'smart-2bhk', label: 'Smart 2BHK – ₹78 Lac', factor: 0.88 },
  { id: 'luxury-3bhk', label: 'Luxury 3BHK – ₹1.2 Cr', factor: 0.65 },
];

export const REPORT_PLATFORMS: ReportOption[] = [
  { id: 'facebook', label: 'Facebook', factor: 1 },
  { id: 'google-ads', label: 'Google Ads', factor: 0.78 },
  { id: '99acres', label: '99acres', factor: 0.64 },
];

const PRESET_FACTOR_MAP: Record<DatePreset, number> = {
  'Last 7 Days': 0.45,
  'Last 30 Days': 0.9,
  'Last 90 Days': 1.25,
  'This Month': 1,
  'Last Month': 0.92,
  'This Year': 1.8,
  Lifetime: 2.3,
  'Custom Range': 1,
};

export const DEFAULT_PRESALES_REPORT: PreSalesReportData = {
  totalLeads: 151,
  siteVisitExecution: {
    title: 'Site Visit Execution',
    centerLabel: '39',
    totalValue: 39,
    mobileTotalValue: 39,
    totalSuffix: 'Total',
    calloutTone: 'orange',
    calloutTitle: 'Missed Visit',
    calloutValue: '5',
    calloutSubtitle: 'Reschedule immediately',
    slices: [
      { name: 'Missed Visit', legendLabel: 'Missed Visits', value: 5, color: '#FB923C', calloutSubtitle: 'Reschedule immediately' },
      { name: 'Total Visits', legendLabel: 'Total Visits', value: 6, color: '#4ADE80' },
      { name: 'Upcoming Visits', legendLabel: 'Upcoming Visits', value: 28, color: '#8CC4FA' },
    ],
  },
  leadEngagement: {
    title: 'Lead Engagement Distribution',
    centerLabel: '52',
    totalValue: 52,
    mobileTotalValue: 39,
    totalSuffix: 'Leads',
    calloutTone: 'green',
    calloutTitle: 'Fresh Leads',
    calloutValue: '18 leads',
    calloutSubtitle: 'Fresh Leads (0-3 Calls)',
    slices: [
      { name: 'Callbacks', legendLabel: 'Callbacks (4-7 Calls)', value: 2, color: '#FACC15' },
      { name: 'Fresh Leads', legendLabel: 'Fresh Leads (0-3 Calls)', value: 18, color: '#4ADE80', calloutSubtitle: 'Fresh Leads (0-3 Calls)' },
      { name: 'Cold/Dead', legendLabel: 'Cold/Dead (8+ Calls)', value: 32, color: '#FDA4AF' },
    ],
  },
  funnel: [
    { label: 'Total Leads', mobileLabel: 'Total Leads', value: 151, color: '#93C5FD' },
    { label: 'Visit Done', mobileLabel: 'Visit Done', value: 118, color: '#A78BFA' },
    { label: 'Interested', mobileLabel: 'Interested', value: 15, color: '#86EFAC' },
    { label: 'Call Back', mobileLabel: 'Call Back', value: 7, color: '#FDE047' },
    { label: 'RTM', mobileLabel: 'RTM', value: 9, color: '#F9A8D4' },
    { label: 'Only WhatsApp', mobileLabel: 'Only WhatsApp', value: 21, color: '#FCA5A5' },
  ],
  followUpChart: [
    { label: 'Avg Delay (days)', chartValue: 1.15, displayValue: '2.3 days', color: '#FBBF24' },
    { label: 'Missed Follow-ups', chartValue: 1.55, displayValue: '14', color: '#F87171' },
    { label: 'Follow-ups Completed', chartValue: 1.85, displayValue: '32', color: '#60A5FA' },
  ],
  followUpSummaries: [
    { id: 'missed', label: 'Missed Follow-Ups', value: '14', sublabel: 'Urgent Today', tone: 'red' },
    { id: 'avg-delay', label: 'Avg Delay', value: '2.3 days', sublabel: 'Per Follow-up', tone: 'amber' },
    { id: 'upcoming', label: 'Upcoming', value: '32', sublabel: 'Next 3 Days', tone: 'blue' },
  ],
  insights: [
    { id: 'ringing', title: 'High Ringing Leads (48)', description: 'Contact strategy needs improvement', tone: 'orange' },
    { id: 'budget', title: 'Budget Mismatch is Major Drop-off (15 leads)', description: 'Campaign pricing may need adjustment', tone: 'yellow' },
    { id: 'conversion', title: 'Visits Conversion Very Low (5 / 151)', description: 'Pre-qualification gap identified', tone: 'blue' },
  ],
};

export function getFilteredReportData(
  projectId: string,
  campaignId: string,
  platformId: string,
  datePreset: DatePreset
): PreSalesReportData {
  const p = REPORT_PROJECTS.find((i) => i.id === projectId)?.factor ?? 1;
  const c = REPORT_CAMPAIGNS.find((i) => i.id === campaignId)?.factor ?? 1;
  const pl = REPORT_PLATFORMS.find((i) => i.id === platformId)?.factor ?? 1;
  const pr = PRESET_FACTOR_MAP[datePreset] ?? 1;
  const factor = p * c * pl * pr;

  if (Math.abs(factor - 1) < 0.001) return DEFAULT_PRESALES_REPORT;

  const totalLeads = scaleCount(DEFAULT_PRESALES_REPORT.totalLeads, factor);
  const missedVisits = scaleCount(5, factor);
  const siteSlices = DEFAULT_PRESALES_REPORT.siteVisitExecution.slices.map((s) => ({
    ...s,
    value: Math.max(1, scaleCount(s.value, factor)),
  }));
  const siteTotal = siteSlices.reduce((sum, s) => sum + s.value, 0);

  return {
    ...DEFAULT_PRESALES_REPORT,
    totalLeads,
    siteVisitExecution: {
      ...DEFAULT_PRESALES_REPORT.siteVisitExecution,
      totalValue: siteTotal,
      mobileTotalValue: siteTotal,
      calloutValue: String(missedVisits),
      slices: siteSlices,
    },
    funnel: DEFAULT_PRESALES_REPORT.funnel.map((bar) => ({
      ...bar,
      value: Math.max(1, scaleCount(bar.value, factor)),
    })),
  };
}

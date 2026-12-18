import type {
  PreSalesDashboardData,
  PreSalesNavItem,
  ProjectContextOption,
} from '@/features/presales/types/presales.types';

export const PRESALES_HEADER_GRADIENT =
  'linear-gradient(90deg, #2D1B4E 0%, #4A3066 100%)';

export const PRESALES_NAV_ITEMS: PreSalesNavItem[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'leads', label: 'Leads' },
  { id: 'site-visit', label: 'Site Visit' },
  { id: 'reports', label: 'Reports' },
];

export const PROJECT_CONTEXT_OPTIONS: ProjectContextOption[] = [
  {
    id: 'chembur-swastik-legacy',
    location: 'Chembur',
    project: 'Swastik',
    projectName: 'Swastik Legacy',
  },
  {
    id: 'vikhroli-skyline',
    location: 'Vikhroli',
    project: 'Skyline',
    projectName: 'Skyline Residency',
  },
  {
    id: 'thane-green-valley',
    location: 'Thane',
    project: 'Green',
    projectName: 'Green Valley',
  },
];

export const DEFAULT_PRESALES_DATA: PreSalesDashboardData = {
  newLeadsCount: 7,
  notificationsCount: 5,
  kpis: [
    { id: 'total-leads', label: 'Total Leads', value: '440', trendLabel: '+12%', tone: 'blue' },
    { id: 'calls-done', label: 'Calls Done', value: '312', trendLabel: '+12%', tone: 'purple' },
    { id: 'total-visits', label: 'Total Visits', value: '18', trendLabel: '+12%', tone: 'green' },
    { id: 'overdue', label: 'Overdue', value: '5/18', mobileValue: '6/18', trendLabel: '+12%', tone: 'orange' },
  ],
  target: { completedCalls: 132, targetCalls: 250, percentage: 55 },
  alerts: [{ id: 'pending-calls-today', label: 'Pending Calls Today', count: 20 }],
  followUps: {
    completionRate: 76,
    items: [
      { id: 'missed-follow-ups', label: 'Missed Follow-Ups', mobileLabel: 'Missed', sublabel: 'Avg. delay 2.3 days', count: 14, mobileCount: 2, tone: 'missed', badgeText: '!' },
      { id: 'todays-schedule', label: "Today's Schedule", mobileLabel: "Today's", sublabel: '8 urgent + 13 scheduled', count: 21, mobileCount: 18, tone: 'today' },
      { id: 'upcoming-follow-ups', label: 'Upcoming', mobileLabel: 'Upcoming', sublabel: 'Next 3 days', count: 14, mobileCount: 14, tone: 'upcoming' },
    ],
  },
  siteVisits: {
    completionRate: 90,
    items: [
      { id: 'missed-visits', label: 'Missed Visits', mobileLabel: 'Missed', sublabel: 'Reschedule immediately', count: 2, mobileCount: 1, tone: 'missed', badgeText: '1' },
      { id: 'todays-visits', label: "Today's Visits", mobileLabel: "Today's", sublabel: 'Next visit: 3:30 PM (45 min)', count: 18, mobileCount: 12, tone: 'today' },
      { id: 'upcoming-visits', label: 'Upcoming Visits', mobileLabel: 'Upcoming', sublabel: 'Next 3 days', count: 32, mobileCount: 32, tone: 'upcoming' },
    ],
  },
  leadEngagement: [
    { id: 'calls-0-3', label: '0-3 Calls', sublabel: 'Fresh Leads', count: 18, tone: 'red', phoneCount: 1 },
    { id: 'calls-4-7', label: '4-7 Calls', sublabel: 'Callbacks', count: 2, tone: 'amber', phoneCount: 1 },
    { id: 'calls-8-plus', label: '8+ Calls', sublabel: 'Potentially dead leads', count: 32, tone: 'teal', phoneCount: 3 },
  ],
  leadsBySource: [
    {
      id: 'social',
      title: 'Social Platforms',
      items: [
        { id: 'facebook', name: 'Facebook', shareText: '35% share', count: 120, iconKey: 'facebook' },
        { id: 'google-ads', name: 'Google Ads', shareText: '25% share', count: 85, iconKey: 'google-ads' },
        { id: 'whatsapp', name: 'WhatsApp', shareText: '12% share', count: 42, iconKey: 'whatsapp' },
      ],
    },
    {
      id: 'third-party',
      title: '3rd Parties',
      items: [
        { id: '99acres', name: '99acres', shareText: '10% share', count: 36, iconKey: '99acres' },
        { id: 'housing', name: 'Housing.com', shareText: '35% share', count: 120, iconKey: 'housing' },
      ],
    },
    {
      id: 'others',
      title: 'Others',
      items: [
        { id: 'ai-calling', name: 'AI Calling', shareText: '35% share', count: 120, iconKey: 'ai-calling' },
        { id: 'walk-in', name: 'Walk-in', shareText: '5% share', count: 18, iconKey: 'walk-in' },
        { id: 'channel-partner', name: 'Channel Partner', shareText: '25% share', count: 85, iconKey: 'channel-partner' },
        { id: 'website', name: 'Website', shareText: '8% share', count: 28, iconKey: 'website' },
        { id: 'referral', name: 'Referral', shareText: '12% share', count: 42, iconKey: 'referral' },
      ],
    },
  ],
};

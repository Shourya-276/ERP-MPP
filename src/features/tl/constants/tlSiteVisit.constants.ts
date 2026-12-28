import type { PreSalesLeadStatItem } from '@/features/presales/types/presalesLeads.types';
import type { SiteVisitColumnId } from '@/features/presales/types/presalesSiteVisit.types';

export type TlSiteVisitMainTab = 'all-visit' | 'report';

export const TL_SITE_VISIT_STATS: PreSalesLeadStatItem[] = [
  { id: 'scheduled', label: 'Scheduled', value: 40, trendText: '+5.2%', mobileTrendText: '+12%', isPositive: true, tone: 'blue' },
  { id: 'completed', label: 'Completed', value: 12, trendText: '+5.2%', mobileTrendText: '+5%', isPositive: true, tone: 'purple' },
  { id: 'missed', label: 'Missed', value: 6, trendText: '-5.2%', mobileTrendText: '-5%', isPositive: false, tone: 'pink' },
  { id: 'converts', label: 'Converts to Revisit', value: 20, trendText: '-5.2%', mobileTrendText: '-5%', isPositive: false, tone: 'orange' },
];

export const TL_DEFAULT_SITE_VISIT_COLUMNS: SiteVisitColumnId[] = [
  'srNo',
  'clientName',
  'contactNumber',
  'configuration',
  'budget',
  'source',
];

export const TL_SITE_VISIT_REPORT_EXECS = [
  { executive: 'Priya Shah', scheduled: 14, completed: 6, missed: 1, converted: 7 },
  { executive: 'Debansh Roy', scheduled: 10, completed: 3, missed: 2, converted: 5 },
  { executive: 'Rohan Tawde', scheduled: 8, completed: 2, missed: 1, converted: 4 },
  { executive: 'Kavya Patil', scheduled: 8, completed: 1, missed: 2, converted: 4 },
];

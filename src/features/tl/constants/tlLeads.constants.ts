import { INITIAL_PRESALES_LEADS } from '@/features/presales/constants/presalesLeads.constants';
import type {
  PreSalesLeadRecord,
  PreSalesLeadStatItem,
} from '@/features/presales/types/presalesLeads.types';

export type TlLeadsMainTab = 'basket' | 'deleted' | 'report';

export const TL_LEADS_STATS: PreSalesLeadStatItem[] = [
  { id: 'new-leads', label: 'New Leads', value: 145, trendText: '+5.2%', mobileTrendText: '+12%', isPositive: true, tone: 'blue' },
  { id: 'calls-done', label: 'Calls Done', value: 102, trendText: '+5.2%', mobileTrendText: '+5%', isPositive: true, tone: 'purple' },
  { id: 'not-answered', label: 'Not Answered', value: 40, trendText: '-5.2%', mobileTrendText: '-5%', isPositive: false, tone: 'pink' },
  { id: 'deleted-leads', label: 'Deleted Leads', value: 20, trendText: '-5.2%', mobileTrendText: '-5%', isPositive: false, tone: 'orange' },
];

export const TL_INITIAL_CANCELLED_LEADS: PreSalesLeadRecord[] = INITIAL_PRESALES_LEADS
  .slice(0, 8)
  .map((item, idx) => ({
    ...item,
    id: `CL-${2601 + idx}`,
    date: '13/01/2026',
    remarksTitle: 'Not Interested',
    remarksSubtitle: 'Cancellation pending TL approval',
    status: 'Lost',
  }));

export const TL_INITIAL_DELETED_LEADS: PreSalesLeadRecord[] = INITIAL_PRESALES_LEADS
  .slice(0, 10)
  .map((item, idx) => ({
    ...item,
    id: `DL-${2701 + idx}`,
    date: '13/01/2026',
    remarksTitle: 'Not Interested',
    remarksSubtitle: 'Removed from active basket',
    status: 'Lost',
  }));

export const TL_LEAD_REPORT_SOURCES = [
  { source: '99 Acres', total: 64, converted: 18, pending: 46 },
  { source: 'MagicBricks', total: 42, converted: 12, pending: 30 },
  { source: 'Walk-in', total: 38, converted: 15, pending: 23 },
  { source: 'CP', total: 29, converted: 9, pending: 20 },
  { source: 'Referral', total: 22, converted: 11, pending: 11 },
];

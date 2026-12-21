import type { DatePreset } from '@/components/common/DateFilterDropdown';

export type PreSalesNavId = 'dashboard' | 'leads' | 'site-visit' | 'reports';

export interface PreSalesNavItem {
  id: PreSalesNavId;
  label: string;
}

export interface ProjectContextOption {
  id: string;
  location: string;
  project: string;
  projectName: string;
}

export interface PreSalesFilterState {
  contextId: string;
  datePreset: DatePreset;
  customRange?: { from: string; to: string };
  searchQuery: string;
}

export type KpiTone = 'blue' | 'purple' | 'green' | 'orange';

export interface PreSalesKpiItem {
  id: 'total-leads' | 'calls-done' | 'total-visits' | 'overdue';
  label: string;
  value: string;
  mobileValue?: string;
  trendLabel: string;
  tone: KpiTone;
}

export interface PreSalesTargetMetrics {
  completedCalls: number;
  targetCalls: number;
  percentage: number;
}

export interface PreSalesAlertItem {
  id: string;
  label: string;
  count: number;
}

export type BucketTone = 'missed' | 'today' | 'upcoming';

export interface ActivityBucketItem {
  id: string;
  label: string;
  mobileLabel: string;
  sublabel: string;
  count: number;
  mobileCount?: number;
  tone: BucketTone;
  badgeText?: string;
}

export interface ActivitySummarySection {
  completionRate: number;
  items: ActivityBucketItem[];
}

export type EngagementTone = 'red' | 'amber' | 'teal';

export interface LeadEngagementTier {
  id: string;
  label: string;
  sublabel: string;
  count: number;
  tone: EngagementTone;
  phoneCount: 1 | 3;
}

export type LeadSourceIconKey =
  | 'facebook'
  | 'google-ads'
  | 'whatsapp'
  | '99acres'
  | 'housing'
  | 'ai-calling'
  | 'walk-in'
  | 'channel-partner'
  | 'website'
  | 'referral';

export interface LeadSourceItem {
  id: string;
  name: string;
  shareText: string;
  count: number;
  iconKey: LeadSourceIconKey;
}

export interface LeadSourceGroup {
  id: 'social' | 'third-party' | 'others';
  title: string;
  items: LeadSourceItem[];
}

export interface PreSalesDashboardData {
  newLeadsCount: number;
  notificationsCount: number;
  kpis: PreSalesKpiItem[];
  target: PreSalesTargetMetrics;
  alerts: PreSalesAlertItem[];
  followUps: ActivitySummarySection;
  siteVisits: ActivitySummarySection;
  leadEngagement: LeadEngagementTier[];
  leadsBySource: LeadSourceGroup[];
}

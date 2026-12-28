export type TlNavId = 'dashboard' | 'projects' | 'team' | 'rights';

export type TlDashboardTab = 'my' | 'team';

export type TlOutcomeMetricKey =
  | 'visits'
  | 'revisits'
  | 'bookings'
  | 'registration'
  | 'cancelled';

export type TlQuarterKey = 'All' | 'Q1' | 'Q2' | 'Q3' | 'Q4';

export type TlDrillDownType = 'follow-ups' | 'site-visits' | 'lead-engagement';

export type TlSiteVisitFilter = 'All' | 'Today' | 'Next 3 Days' | 'Missed Only';

export interface TlKpiItem {
  id: string;
  label: string;
  value: string;
  subValue?: string;
  trend: string;
  isPositive: boolean;
  tone: 'lime' | 'yellow' | 'amber' | 'orange' | 'teal' | 'red' | 'blue' | 'mint' | 'purple';
  hasViewMore?: boolean;
}

export interface TlAlertItem {
  id: string;
  label: string;
  count: number;
  icon: 'clock' | 'card' | 'trash' | 'box';
}

export interface TlOutcomeMetricRow {
  key: TlOutcomeMetricKey;
  label: string;
  valueText: string;
  sublabel: string;
}

export interface TlOutcomeChartPoint {
  month: string;
  Marketing: number;
  PreSales: number;
  Referral: number;
  ChannelPartner: number;
  DeveloperReference: number;
}

export interface TlFollowUpBreakdownRow {
  id: string;
  executive: string;
  totalFollowUps: number;
  missed: number;
  today: number;
  upcoming: number;
}

export interface TlSiteVisitBreakdownRow {
  id: string;
  executive: string;
  assigned: number;
  completed: number;
  missed: number;
  upcoming: number;
  bucket: Exclude<TlSiteVisitFilter, 'All'>;
}

export interface TlLeadEngagementRow {
  id: string;
  executive: string;
  fresh: number;
  callback: number;
  cold: number;
  total: number;
}

export interface TlTeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  project: string;
  leads: number;
  sales: number;
  conversion: string;
  target: string;
  rating: number;
  growth: string;
  isTopPerformer?: boolean;
}

export interface TlActivityUpdate {
  id: string;
  type: 'sale' | 'payment' | 'member';
  title: string;
  description: string;
  timeAgo: string;
  amountText?: string;
}

export interface TlNotificationItem {
  id: string;
  sender: string;
  actionText: string;
  taskTitle: string;
  description: string;
  section: 'Today' | 'This week';
  unread: boolean;
  avatar: string;
}

import type {
  TlActivityUpdate,
  TlAlertItem,
  TlFollowUpBreakdownRow,
  TlLeadEngagementRow,
  TlNotificationItem,
  TlOutcomeChartPoint,
  TlOutcomeMetricKey,
  TlOutcomeMetricRow,
  TlSiteVisitBreakdownRow,
  TlTeamMember,
  TlKpiItem,
} from '../types/tl.types';

export const TL_KPI_ITEMS: TlKpiItem[] = [
  { id: 'avg-maintained', label: 'Avg. Maintained', value: '₹17,900', subValue: '/ ₹18,000', trend: '+12% vs last period', isPositive: true, tone: 'lime' },
  { id: 'carpet-area', label: 'Carpet Area Sold', value: '25,000', subValue: '/ 40,000', trend: '+12% vs last period', isPositive: true, tone: 'yellow' },
  { id: 'revenue-earned', label: 'Revenue Earned', value: '₹43 Cr', subValue: '/ ₹72 Cr', trend: '+12% vs last period', isPositive: true, tone: 'amber' },
  { id: 'sales-report', label: 'Sales Report', value: '210', trend: '-3% vs last period', isPositive: false, tone: 'orange', hasViewMore: true },
  { id: 'registrations', label: 'Registrations', value: '193', trend: '-3% vs last period', isPositive: false, tone: 'teal', hasViewMore: true },
  { id: 'cancellations', label: 'Cancellations', value: '29', trend: '-3% vs last period', isPositive: false, tone: 'red', hasViewMore: true },
  { id: 'leads-generated', label: 'Leads Generated', value: '2390+', trend: '+12% vs last period', isPositive: true, tone: 'blue', hasViewMore: true },
  { id: 'visits', label: 'Visits', value: '412', trend: '+12% vs last period', isPositive: true, tone: 'mint', hasViewMore: true },
  { id: 'revisits', label: 'Revisits', value: '241', trend: '+12% vs last period', isPositive: true, tone: 'purple', hasViewMore: true },
];

export const TL_ALERTS: TlAlertItem[] = [
  { id: 'pending-reg', label: 'Pending Registrations', count: 20, icon: 'clock' },
  { id: 'pending-pay', label: 'Pending Payments', count: 8, icon: 'card' },
  { id: 'deleted-leads', label: 'Deleted Leads Approvals', count: 3, icon: 'trash' },
  { id: 'placeholder-1', label: 'Place Holder', count: 12, icon: 'box' },
  { id: 'placeholder-2', label: 'Place Holder', count: 12, icon: 'box' },
];

export const TL_OUTCOME_METRICS: TlOutcomeMetricRow[] = [
  { key: 'visits', label: 'Visits', valueText: '31 visits', sublabel: 'Total customer interactions' },
  { key: 'revisits', label: 'Revisits', valueText: '20 revisits', sublabel: 'Repeat visit interactions' },
  { key: 'bookings', label: 'Bookings Done', valueText: '65 bookings done', sublabel: 'Total confirmed bookings' },
  { key: 'registration', label: 'Registration', valueText: '3 Registration Done', sublabel: 'Confirmed registrations' },
  { key: 'cancelled', label: 'Cancelled', valueText: '3 bookings cancelled', sublabel: 'Bookings withdrawn' },
];

const BASE_SERIES: TlOutcomeChartPoint[] = [
  { month: 'Jan', Marketing: 100, PreSales: 18, Referral: 152, ChannelPartner: 92, DeveloperReference: 255 },
  { month: 'Feb', Marketing: 122, PreSales: 12, Referral: 175, ChannelPartner: 112, DeveloperReference: 298 },
  { month: 'Mar', Marketing: 104, PreSales: 14, Referral: 146, ChannelPartner: 96, DeveloperReference: 266 },
  { month: 'Apr', Marketing: 156, PreSales: 18, Referral: 196, ChannelPartner: 132, DeveloperReference: 318 },
  { month: 'May', Marketing: 112, PreSales: 16, Referral: 164, ChannelPartner: 106, DeveloperReference: 288 },
  { month: 'Jun', Marketing: 178, PreSales: 20, Referral: 208, ChannelPartner: 146, DeveloperReference: 340 },
];

const METRIC_SCALE: Record<TlOutcomeMetricKey, number> = {
  visits: 1,
  revisits: 0.78,
  bookings: 0.9,
  registration: 0.68,
  cancelled: 0.42,
};

export function getTlOutcomeChartData(
  metric: TlOutcomeMetricKey,
  quarter: 'All' | 'Q1' | 'Q2' | 'Q3' | 'Q4'
): TlOutcomeChartPoint[] {
  const factor = METRIC_SCALE[metric];
  const quarterSlice =
    quarter === 'Q1'
      ? BASE_SERIES.slice(0, 3)
      : quarter === 'Q2'
        ? BASE_SERIES.slice(3, 6)
        : quarter === 'Q3'
          ? BASE_SERIES.slice(0, 3).map((p, i) => ({ ...p, month: ['Jul', 'Aug', 'Sep'][i] }))
          : quarter === 'Q4'
            ? BASE_SERIES.slice(3, 6).map((p, i) => ({ ...p, month: ['Oct', 'Nov', 'Dec'][i] }))
            : BASE_SERIES;

  return quarterSlice.map((pt) => ({
    month: pt.month,
    Marketing: Math.round(pt.Marketing * factor),
    PreSales: Math.round(pt.PreSales * factor),
    Referral: Math.round(pt.Referral * factor),
    ChannelPartner: Math.round(pt.ChannelPartner * factor),
    DeveloperReference: Math.round(pt.DeveloperReference * factor),
  }));
}

export const TL_FOLLOWUP_BREAKDOWN: TlFollowUpBreakdownRow[] = [
  { id: 'fu-1', executive: 'Executive A', totalFollowUps: 42, missed: 3, today: 2, upcoming: 12 },
  { id: 'fu-2', executive: 'Executive B', totalFollowUps: 36, missed: 6, today: 10, upcoming: 4 },
  { id: 'fu-3', executive: 'Executive C', totalFollowUps: 28, missed: 5, today: 5, upcoming: 2 },
];

export const TL_SITE_VISIT_BREAKDOWN: TlSiteVisitBreakdownRow[] = [
  { id: 'sv-1', executive: 'Executive A', assigned: 18, completed: 17, missed: 1, upcoming: 4, bucket: 'Today' },
  { id: 'sv-2', executive: 'Executive B', assigned: 14, completed: 14, missed: 0, upcoming: 6, bucket: 'Next 3 Days' },
  { id: 'sv-3', executive: 'Executive C', assigned: 10, completed: 9, missed: 1, upcoming: 2, bucket: 'Missed Only' },
];

export const TL_LEAD_ENGAGEMENT_BREAKDOWN: TlLeadEngagementRow[] = [
  { id: 'le-1', executive: 'Executive A', fresh: 6, callback: 1, cold: 3, total: 10 },
  { id: 'le-2', executive: 'Executive B', fresh: 8, callback: 1, cold: 5, total: 14 },
  { id: 'le-3', executive: 'Executive C', fresh: 4, callback: 0, cold: 4, total: 8 },
];

export const TL_TEAM_PROJECTS = ['All Projects', 'Swastik Legacy', 'Swastik Platinum', 'Skyline Residency'] as const;

export const TL_TEAM_MEMBERS: TlTeamMember[] = [
  { id: 'tm-1', name: 'Rohan Mehta', role: 'Senior Sales Rep', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&fit=crop&q=80', project: 'Swastik Legacy', leads: 45, sales: 12, conversion: '26.7%', target: '15/20', rating: 4.9, growth: '+6%', isTopPerformer: true },
  { id: 'tm-2', name: 'Anjali Desai', role: 'Senior Sales Rep', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&fit=crop&q=80', project: 'Swastik Legacy', leads: 45, sales: 12, conversion: '26.7%', target: '15/20', rating: 4.9, growth: '+6%' },
  { id: 'tm-3', name: 'Hutesha Singh', role: 'Senior Sales Rep', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=96&fit=crop&q=80', project: 'Swastik Legacy', leads: 45, sales: 12, conversion: '26.7%', target: '15/20', rating: 4.9, growth: '+6%' },
  { id: 'tm-4', name: 'Rahul Mishra', role: 'Senior Sales Rep', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=96&fit=crop&q=80', project: 'Swastik Platinum', leads: 45, sales: 12, conversion: '26.7%', target: '15/20', rating: 4.9, growth: '+6%' },
  { id: 'tm-5', name: 'Priya Patel', role: 'Senior Sales Rep', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=96&fit=crop&q=80', project: 'Swastik Legacy', leads: 45, sales: 12, conversion: '26.7%', target: '15/20', rating: 4.9, growth: '+6%' },
  { id: 'tm-6', name: 'Suchita Rathore', role: 'Senior Sales Rep', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=96&fit=crop&q=80', project: 'Skyline Residency', leads: 45, sales: 12, conversion: '26.7%', target: '15/20', rating: 4.9, growth: '+6%' },
  { id: 'tm-7', name: 'Sonia Mehta', role: 'Senior Sales Rep', avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=96&fit=crop&q=80', project: 'Swastik Legacy', leads: 45, sales: 12, conversion: '26.7%', target: '15/20', rating: 4.9, growth: '+6%' },
  { id: 'tm-8', name: 'Aarovi Patil', role: 'Senior Sales Rep', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=96&fit=crop&q=80', project: 'Swastik Platinum', leads: 45, sales: 12, conversion: '26.7%', target: '15/20', rating: 4.9, growth: '+6%' },
];

export const TL_RECENT_ACTIVITY: TlActivityUpdate[] = [
  { id: 'act-1', type: 'sale', title: 'New Sale Closed', description: 'Priya Patel closed deal with TechCorp Ltd', timeAgo: '2m ago', amountText: '₹1,30,000' },
  { id: 'act-2', type: 'payment', title: 'Payment Received', description: 'Rahul Mishra Project - Phase 1', timeAgo: '15m ago', amountText: '₹80,000' },
  { id: 'act-3', type: 'member', title: 'New Team Member', description: 'Nishant Verma joined the team', timeAgo: '1hr ago' },
  { id: 'act-4', type: 'member', title: 'New Team Member', description: 'Rohit Sharma joined the team', timeAgo: '1hr ago' },
  { id: 'act-5', type: 'member', title: 'New Team Member', description: 'Varun Dasani joined the team', timeAgo: '1hr ago' },
];

export const TL_NOTIFICATIONS: TlNotificationItem[] = [
  { id: 'tn-1', sender: 'AGM', actionText: 'has assigned you a', taskTitle: 'Payment Task', description: 'You need to do a payment check on shruti patil', section: 'Today', unread: true, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&fit=crop&q=80' },
  { id: 'tn-2', sender: 'AGM', actionText: 'has assigned you a', taskTitle: 'Revisit Task', description: 'You need to do a revisit call on shruti patil', section: 'Today', unread: true, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&fit=crop&q=80' },
  { id: 'tn-3', sender: 'AGM', actionText: 'has assigned you a', taskTitle: 'Payment Follow Up', description: 'You need to do a follow up call on shruti patil', section: 'This week', unread: false, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&fit=crop&q=80' },
  { id: 'tn-4', sender: 'AGM', actionText: 'has assigned you a', taskTitle: 'Calling Task', description: 'You need to do a follow up call on shruti patil', section: 'This week', unread: false, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&fit=crop&q=80' },
];

export interface ReportOption {
  id: string;
  label: string;
  factor: number;
}

export interface DonutSliceItem {
  name: string;
  legendLabel: string;
  value: number;
  color: string;
  calloutTitle?: string;
  calloutSubtitle?: string;
}

export interface DonutReportCardData {
  title: string;
  centerLabel: string;
  totalValue: number;
  mobileTotalValue: number;
  totalSuffix: string;
  calloutTone: 'orange' | 'green';
  calloutTitle: string;
  calloutValue: string;
  calloutSubtitle: string;
  slices: DonutSliceItem[];
}

export interface FunnelBarItem {
  label: string;
  mobileLabel: string;
  value: number;
  color: string;
}

export interface FollowUpChartRow {
  label: string;
  chartValue: number;
  displayValue: string;
  color: string;
}

export interface FollowUpSummaryCard {
  id: string;
  label: string;
  value: string;
  sublabel: string;
  tone: 'red' | 'amber' | 'blue';
}

export interface KeyInsightItem {
  id: string;
  title: string;
  description: string;
  tone: 'orange' | 'yellow' | 'blue';
}

export interface PreSalesReportData {
  totalLeads: number;
  siteVisitExecution: DonutReportCardData;
  leadEngagement: DonutReportCardData;
  funnel: FunnelBarItem[];
  followUpChart: FollowUpChartRow[];
  followUpSummaries: FollowUpSummaryCard[];
  insights: KeyInsightItem[];
}

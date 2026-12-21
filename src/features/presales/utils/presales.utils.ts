import type {
  LeadSourceGroup,
  PreSalesNavId,
  ProjectContextOption,
} from '@/features/presales/types/presales.types';
import { PROJECT_CONTEXT_OPTIONS } from '@/features/presales/constants/presales.constants';

export const PRESALES_NAV_ROUTES: Record<PreSalesNavId, string> = {
  dashboard: '/presales/dashboard',
  leads: '/presales/leads',
  'site-visit': '/presales/site-visit',
  reports: '/presales/reports',
};

export function downloadCsvFile(csvContent: string, filename: string): void {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function getTimeGreeting(date: Date = new Date()): string {
  const hour = date.getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export function clampPercentage(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function getProjectContextById(contextId: string): ProjectContextOption {
  return (
    PROJECT_CONTEXT_OPTIONS.find((item) => item.id === contextId) ??
    PROJECT_CONTEXT_OPTIONS[0]
  );
}

export function filterLeadSourceGroups(
  groups: LeadSourceGroup[],
  searchQuery: string
): LeadSourceGroup[] {
  const normalized = searchQuery.trim().toLowerCase();
  if (!normalized) return groups;

  return groups
    .map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          item.name.toLowerCase().includes(normalized) ||
          group.title.toLowerCase().includes(normalized)
      ),
    }))
    .filter((group) => group.items.length > 0);
}

export function scaleCount(base: number, factor: number): number {
  return Math.max(0, Math.round(base * factor));
}

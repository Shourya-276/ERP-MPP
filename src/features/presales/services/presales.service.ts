import type { DatePreset } from '@/components/common/DateFilterDropdown';
import { DEFAULT_PRESALES_DATA } from '@/features/presales/constants/presales.constants';
import type {
  PreSalesDashboardData,
  PreSalesFilterState,
} from '@/features/presales/types/presales.types';
import { clampPercentage, scaleCount } from '@/features/presales/utils/presales.utils';

const PRESET_FACTORS: Record<DatePreset, number> = {
  'Last 7 Days': 0.4,
  'Last 30 Days': 0.85,
  'Last 90 Days': 1.35,
  'This Month': 1,
  'Last Month': 0.9,
  'This Year': 2.2,
  Lifetime: 3.1,
  'Custom Range': 1,
};

const CONTEXT_FACTORS: Record<string, number> = {
  'chembur-swastik-legacy': 1,
  'vikhroli-skyline': 0.82,
  'thane-green-valley': 0.68,
};

export async function fetchPreSalesDashboardData(
  filters: PreSalesFilterState
): Promise<PreSalesDashboardData> {
  const presetFactor = PRESET_FACTORS[filters.datePreset] ?? 1;
  const contextFactor = CONTEXT_FACTORS[filters.contextId] ?? 1;
  const factor = presetFactor * contextFactor;

  if (Math.abs(factor - 1) < 0.001) {
    return DEFAULT_PRESALES_DATA;
  }

  const base = DEFAULT_PRESALES_DATA;
  const completedCalls = scaleCount(base.target.completedCalls, factor);
  const targetCalls = base.target.targetCalls;
  const totalVisits = scaleCount(18, factor);
  const overdueTop = Math.min(totalVisits, scaleCount(5, factor));

  return {
    ...base,
    kpis: base.kpis.map((kpi) => {
      if (kpi.id === 'total-leads') {
        return { ...kpi, value: String(scaleCount(440, factor)) };
      }
      if (kpi.id === 'calls-done') {
        return { ...kpi, value: String(scaleCount(312, factor)) };
      }
      if (kpi.id === 'total-visits') {
        return { ...kpi, value: String(totalVisits) };
      }
      return {
        ...kpi,
        value: `${overdueTop}/${Math.max(1, totalVisits)}`,
        mobileValue: `${Math.min(totalVisits, overdueTop + 1)}/${Math.max(1, totalVisits)}`,
      };
    }),
    target: {
      completedCalls,
      targetCalls,
      percentage: clampPercentage((completedCalls / targetCalls) * 100),
    },
    leadsBySource: base.leadsBySource.map((group) => ({
      ...group,
      items: group.items.map((item) => ({
        ...item,
        count: scaleCount(item.count, factor),
      })),
    })),
  };
}

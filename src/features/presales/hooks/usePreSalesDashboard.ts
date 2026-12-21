import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { DatePreset } from '@/components/common/DateFilterDropdown';
import {
  DEFAULT_PRESALES_DATA,
  PROJECT_CONTEXT_OPTIONS,
} from '@/features/presales/constants/presales.constants';
import { fetchPreSalesDashboardData } from '@/features/presales/services/presales.service';
import type {
  PreSalesFilterState,
  PreSalesNavId,
} from '@/features/presales/types/presales.types';
import {
  filterLeadSourceGroups,
  getProjectContextById,
} from '@/features/presales/utils/presales.utils';

export function usePreSalesDashboard() {
  const [activeNav, setActiveNav] = useState<PreSalesNavId>('dashboard');
  const [filters, setFilters] = useState<PreSalesFilterState>({
    contextId: PROJECT_CONTEXT_OPTIONS[0].id,
    datePreset: 'This Month',
    searchQuery: '',
  });

  const query = useQuery({
    queryKey: ['presales-dashboard', filters.contextId, filters.datePreset, filters.customRange],
    queryFn: () => fetchPreSalesDashboardData(filters),
    initialData: DEFAULT_PRESALES_DATA,
  });

  const activeContext = useMemo(
    () => getProjectContextById(filters.contextId),
    [filters.contextId]
  );

  const filteredSources = useMemo(
    () => filterLeadSourceGroups(query.data.leadsBySource, filters.searchQuery),
    [query.data.leadsBySource, filters.searchQuery]
  );

  const setContextId = (contextId: string) => {
    setFilters((prev) => ({ ...prev, contextId }));
  };

  const setDatePreset = (datePreset: DatePreset) => {
    setFilters((prev) => ({ ...prev, datePreset }));
  };

  const setCustomRange = (from: Date, to: Date) => {
    setFilters((prev) => ({
      ...prev,
      datePreset: 'Custom Range',
      customRange: {
        from: from.toISOString(),
        to: to.toISOString(),
      },
    }));
  };

  const setSearchQuery = (searchQuery: string) => {
    setFilters((prev) => ({ ...prev, searchQuery }));
  };

  return {
    activeNav,
    setActiveNav,
    filters,
    activeContext,
    contextOptions: PROJECT_CONTEXT_OPTIONS,
    data: query.data,
    filteredSources,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
    setContextId,
    setDatePreset,
    setCustomRange,
    setSearchQuery,
  };
}

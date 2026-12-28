import { useMemo, useState } from 'react';
import {
  getTlOutcomeChartData,
  TL_TEAM_MEMBERS,
} from '../constants/tl.constants';
import type {
  TlDashboardTab,
  TlDrillDownType,
  TlOutcomeMetricKey,
  TlQuarterKey,
} from '../types/tl.types';

export function useTlDashboard() {
  const [activeTab, setActiveTab] = useState<TlDashboardTab>('my');
  const [headerSearch, setHeaderSearch] = useState('');
  const [selectedMetric, setSelectedMetric] = useState<TlOutcomeMetricKey>('visits');
  const [selectedQuarter, setSelectedQuarter] = useState<TlQuarterKey>('All');
  const [activeDrillDown, setActiveDrillDown] = useState<TlDrillDownType | null>(null);
  const [memberSearch, setMemberSearch] = useState('');
  const [selectedProject, setSelectedProject] = useState('Swastik Legacy');

  const outcomeData = useMemo(
    () => getTlOutcomeChartData(selectedMetric, selectedQuarter),
    [selectedMetric, selectedQuarter]
  );

  const filteredMembers = useMemo(() => {
    const query = (memberSearch || headerSearch).trim().toLowerCase();
    return TL_TEAM_MEMBERS.filter((member) => {
      const matchesProject =
        selectedProject === 'All Projects' || member.project === selectedProject;
      const matchesQuery =
        !query ||
        member.name.toLowerCase().includes(query) ||
        member.role.toLowerCase().includes(query);
      return matchesProject && matchesQuery;
    });
  }, [memberSearch, headerSearch, selectedProject]);

  return {
    activeTab,
    setActiveTab,
    headerSearch,
    setHeaderSearch,
    selectedMetric,
    setSelectedMetric,
    selectedQuarter,
    setSelectedQuarter,
    outcomeData,
    activeDrillDown,
    setActiveDrillDown,
    memberSearch,
    setMemberSearch,
    selectedProject,
    setSelectedProject,
    filteredMembers,
  };
}

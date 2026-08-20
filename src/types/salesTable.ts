import React from 'react';

export interface ColumnDef<T = any> {
  key: string;
  header: React.ReactNode | string;
  accessor?: keyof T | ((item: T, index: number) => any);
  cell?: (item: T, index: number) => React.ReactNode;
  align?: 'left' | 'center' | 'right';
  className?: string;
  headerClassName?: string;
}

export interface ActionConfig<T = any> {
  key: string;
  label: string;
  icon: React.ComponentType<{ className?: string }> | React.ReactNode;
  colorClass?: string;
  bgClass?: string;
  onClick: (item: T, e: React.MouseEvent<HTMLButtonElement>) => void;
  show?: (item: T) => boolean;
}

export interface SalesTableProps<T = any> {
  title?: string;
  titleClassName?: string;
  columns: ColumnDef<T>[];
  actions?: ActionConfig<T>[];
  data: T[];
  onRowClick?: (item: T, index: number) => void;
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  headerActions?: React.ReactNode;
  filterTabs?: React.ReactNode;
  totalEntries?: number;
  currentPage?: number;
  pageSize?: number;
  onPageChange?: (page: number) => void;
  emptyMessage?: string;
  rowClassName?: (item: T, index: number) => string;
  tableHeaderClassName?: string;
  catClassName?: string;
}

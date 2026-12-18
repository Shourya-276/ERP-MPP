import React from 'react';
import { ColumnDef } from '@/features/sales/types/salesTable';
import StatusBadge from '@/features/sales/table/StatusBadge';

export const siteVisitColumns: ColumnDef[] = [
  {
    key: 'id',
    header: 'Sr. no',
    accessor: 'id',
    className: 'text-[11px] font-bold text-gray-400',
  },
  {
    key: 'name',
    header: 'Client Name',
    accessor: 'name',
    cell: (item) => (
      <span className="text-sm font-black text-gray-900 hover:text-purple-600 transition-colors text-left inline-block">
        {String(item.name ?? '')}
      </span>
    ),
  },
  {
    key: 'contact',
    header: 'Contact Number',
    accessor: 'contact',
    className: 'text-xs font-bold text-gray-600',
  },
  {
    key: 'requirement',
    header: 'Requirement',
    accessor: 'requirement',
    className: 'text-xs font-bold text-[#60337C]/80',
  },
  {
    key: 'budget',
    header: 'Budget',
    accessor: 'budget',
    className: 'text-xs font-bold text-[#60337C]/80',
  },
  {
    key: 'status',
    header: 'Status',
    accessor: 'status',
    align: 'center',
    cell: (item) => <StatusBadge status={String(item.status ?? '')} variant="lead" />,
  },
  {
    key: 'source',
    header: 'Source',
    accessor: 'source',
    align: 'center',
    className: 'text-xs font-bold text-gray-500',
  },
];

export default siteVisitColumns;

import React from 'react';
import { ColumnDef } from '@/features/sales/types/salesTable';
import StatusBadge from '@/features/sales/table/StatusBadge';

export const salesReportColumns: ColumnDef[] = [
  {
    key: 'sr',
    header: 'Sr. no',
    accessor: (item, index) => index + 1,
    className: 'text-[11px] font-bold text-gray-400',
  },
  {
    key: 'unit',
    header: 'Unit',
    accessor: 'unit',
    className: 'text-xs font-black text-[#1a1a1a]',
  },
  {
    key: 'status',
    header: 'Status',
    accessor: 'status',
    align: 'center',
    cell: (item) => <StatusBadge status={String(item.status ?? '')} variant="report" />,
  },
  {
    key: 'source',
    header: 'Source',
    accessor: 'source',
    className: 'text-xs font-bold text-gray-500',
  },
  {
    key: 'floor',
    header: 'Floor',
    accessor: 'floor',
    align: 'center',
    className: 'text-xs font-bold text-gray-700',
  },
  {
    key: 'type',
    header: 'Typology',
    accessor: 'type',
    align: 'center',
    className: 'text-xs font-bold text-gray-700',
  },
  {
    key: 'agreementValue',
    header: 'Agreement Value',
    accessor: 'agreementValue',
    align: 'right',
    className: 'text-xs font-black text-[#1a1a1a]',
  },
  {
    key: 'allInclusive',
    header: 'All Inclusive',
    accessor: 'allInclusive',
    align: 'right',
    className: 'text-xs font-black text-[#1a1a1a]',
  },
  {
    key: 'carPark',
    header: 'Car Parking',
    accessor: 'carPark',
    align: 'center',
    className: 'text-xs font-bold text-gray-500',
  },
];

export default salesReportColumns;

import React from 'react';
import { ColumnDef } from '@/types/salesTable';
import StatusBadge from '../table/StatusBadge';

export const salesReportColumns: ColumnDef[] = [
  {
    key: 'sr',
    header: 'Sr. no',
    accessor: 'sr',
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
    cell: (item) => <StatusBadge status={item.status} variant="report" />,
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
    key: 'areaFeet',
    header: 'Area Feet',
    accessor: 'areaFeet',
    align: 'center',
    className: 'text-xs font-bold text-gray-700',
  },
  {
    key: 'areaMtr',
    header: 'Area Mtr[A]',
    accessor: 'areaMtr',
    align: 'center',
    className: 'text-xs font-bold text-gray-700',
  },
  {
    key: 'type',
    header: 'Type',
    accessor: 'type',
    align: 'center',
    className: 'text-xs font-bold text-gray-700',
  },
  {
    key: 'rrYear',
    header: 'RR Year',
    accessor: 'rrYear',
    align: 'center',
    className: 'text-xs font-bold text-gray-500',
  },
  {
    key: 'rrRate',
    header: 'RR Rate[B]',
    accessor: 'rrRate',
    align: 'right',
    className: 'text-xs font-black text-[#1a1a1a]',
  },
  {
    key: 'rrFactor',
    header: 'RR Factor[C]',
    accessor: 'rrFactor',
    align: 'center',
    className: 'text-xs font-bold text-[#1a1a1a]',
  },
  {
    key: 'marketVal',
    header: 'Market Value[A*B*1.1*C]',
    accessor: 'marketVal',
    align: 'center',
    className: 'text-xs font-black text-[#1a1a1a]',
  },
  {
    key: 'carPark',
    header: 'Car Park Value[13.94*B*0.25]',
    accessor: 'carPark',
    align: 'center',
    className: 'text-xs font-black text-[#1a1a1a]',
  },
  {
    key: 'total',
    header: 'Total',
    accessor: 'total',
    align: 'center',
    className: 'text-sm font-black text-[#4A1D59]',
  },
];

export default salesReportColumns;

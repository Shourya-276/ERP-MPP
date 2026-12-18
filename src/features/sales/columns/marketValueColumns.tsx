import React from 'react';
import { ColumnDef } from '@/features/sales/types/salesTable';
import StatusBadge from '@/features/sales/table/StatusBadge';

export interface MarketValueItem {
  sr: number;
  unit: string;
  status: string;
  floor: string;
  areaFeet: string;
  areaMtr: string;
  type: string;
  rrYear: string;
  rrRate: string;
  rrFactor: string;
  marketValue?: string;
}

export const marketValueColumns: ColumnDef<MarketValueItem>[] = [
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
    cell: (item) => <StatusBadge status={item.status} variant="report" />,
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
    className: 'text-xs font-bold text-gray-700',
  },
  {
    key: 'rrRate',
    header: 'RR Rate[B]',
    accessor: 'rrRate',
    align: 'center',
    className: 'text-xs font-bold text-gray-700',
  },
  {
    key: 'rrFactor',
    header: 'RR Factor[C]',
    accessor: 'rrFactor',
    align: 'center',
    className: 'text-xs font-bold text-gray-700',
  },
];

export default marketValueColumns;

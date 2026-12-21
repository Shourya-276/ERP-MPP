import React from 'react';
import { ColumnDef } from '@/features/sales/types/salesTable';

export interface CancellationItem {
  sr: string;
  customer: string;
  contact: string;
  wing: string;
  floor: string;
  unit: string;
  agreementValue: string;
  allInclusive: string;
  reason: string;
  cancellationSource?: string;
}

export const cancellationColumns: ColumnDef<CancellationItem>[] = [
  {
    key: 'sr',
    header: 'Sr. no',
    accessor: (item, index) => index + 1,
    className: 'text-[11px] font-bold text-gray-400',
  },
  {
    key: 'customer',
    header: 'Customer Name',
    accessor: 'customer',
    className: 'text-xs font-black text-[#1a1a1a]',
  },
  {
    key: 'contact',
    header: 'Contact No',
    accessor: 'contact',
    className: 'text-xs font-bold text-gray-500',
  },
  {
    key: 'wing',
    header: 'Wing',
    accessor: 'wing',
    align: 'center',
    className: 'text-xs font-bold text-gray-700',
  },
  {
    key: 'floor',
    header: 'Floor',
    accessor: 'floor',
    align: 'center',
    className: 'text-xs font-bold text-gray-700',
  },
  {
    key: 'unit',
    header: 'Unit No',
    accessor: 'unit',
    align: 'center',
    className: 'text-xs font-black text-[#60337C]',
  },
  {
    key: 'agreementValue',
    header: 'Agreement Value',
    accessor: 'agreementValue',
    align: 'right',
    className: 'text-xs font-bold text-gray-700',
  },
  {
    key: 'allInclusive',
    header: 'All Inclusive',
    accessor: 'allInclusive',
    align: 'right',
    className: 'text-xs font-bold text-gray-700',
  },
  {
    key: 'reason',
    header: 'Reason for Cancellation',
    accessor: 'reason',
    className: 'text-xs font-bold text-gray-500',
  },
  {
    key: 'cancellationSource',
    header: 'Cancellation Source',
    accessor: (item) => item.cancellationSource ?? '-',
    className: 'text-xs font-bold text-gray-500',
  },
];

export default cancellationColumns;

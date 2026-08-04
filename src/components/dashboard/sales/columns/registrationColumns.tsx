import React from 'react';
import { ColumnDef } from '@/types/salesTable';
import StatusBadge from '../table/StatusBadge';

export interface RegisteredLeadItem {
  sr: string;
  client: string;
  contact: string;
  bookingDate?: string;
  regDate?: string;
  timeline?: string;
  revisitDate?: string;
  revisitCount?: string;
  lastVisit?: string;
  requirement?: string;
  budget?: string;
  remarks?: string;
  status: string;
}

export const registeredColumns: ColumnDef[] = [
  {
    key: 'sr',
    header: 'Sr. no',
    accessor: 'sr',
    className: 'text-[11px] font-bold text-gray-400',
  },
  {
    key: 'client',
    header: 'Client Name',
    accessor: 'client',
    className: 'text-xs font-black text-[#1a1a1a]',
  },
  {
    key: 'contact',
    header: 'Contact Number',
    accessor: 'contact',
    className: 'text-xs font-bold text-gray-500',
  },
  {
    key: 'bookingDate',
    header: 'Booking Date',
    accessor: 'bookingDate',
    className: 'text-xs font-bold text-gray-700',
  },
  {
    key: 'regDate',
    header: 'Reg Date',
    accessor: 'regDate',
    className: 'text-xs font-bold text-gray-700',
  },
  {
    key: 'timeline',
    header: 'Reg. Timeline',
    accessor: 'timeline',
    className: 'text-xs font-bold text-[#4A1D59]',
  },
  {
    key: 'revisitDate',
    header: 'Revisit Date',
    accessor: 'revisitDate',
    className: 'text-xs font-bold text-gray-700',
  },
  {
    key: 'revisitCount',
    header: 'Revisit Count',
    accessor: 'revisitCount',
    align: 'center',
    className: 'text-xs font-bold text-gray-700',
  },
  {
    key: 'lastVisit',
    header: 'Last Visit Date',
    accessor: 'lastVisit',
    className: 'text-xs font-bold text-gray-700',
  },
  {
    key: 'status',
    header: 'Registration Status',
    accessor: 'status',
    cell: (item) => <StatusBadge status={item.status} variant="registration" />,
  },
];

export const pendingRegistrationColumns: ColumnDef[] = [
  {
    key: 'sr',
    header: 'Sr. no',
    accessor: 'sr',
    className: 'text-[11px] font-bold text-gray-400',
  },
  {
    key: 'client',
    header: 'Client Name',
    accessor: 'client',
    className: 'text-xs font-black text-[#1a1a1a]',
  },
  {
    key: 'contact',
    header: 'Contact Number',
    accessor: 'contact',
    className: 'text-xs font-bold text-gray-500',
  },
  {
    key: 'requirement',
    header: 'Requirement',
    accessor: 'requirement',
    className: 'text-xs font-bold text-[#4A1D59]',
  },
  {
    key: 'budget',
    header: 'Budget',
    accessor: 'budget',
    className: 'text-xs font-black text-orange-600',
  },
  {
    key: 'remarks',
    header: 'Remarks',
    accessor: 'remarks',
    className: 'text-xs font-bold text-gray-500',
  },
  {
    key: 'revisitDate',
    header: 'Revisit Date',
    accessor: 'revisitDate',
    className: 'text-xs font-bold text-gray-700',
  },
  {
    key: 'revisitCount',
    header: 'Revisit Count',
    accessor: 'revisitCount',
    align: 'center',
    className: 'text-xs font-bold text-gray-700',
  },
  {
    key: 'lastVisit',
    header: 'Last Visit Date',
    accessor: 'lastVisit',
    className: 'text-xs font-bold text-gray-700',
  },
  {
    key: 'status',
    header: 'Registration Status',
    accessor: 'status',
    cell: (item) => <StatusBadge status={item.status} variant="registration" />,
  },
];

export function getRegistrationColumns(isReviewMode: boolean): ColumnDef[] {
  return isReviewMode ? pendingRegistrationColumns : registeredColumns;
}

export default registeredColumns;

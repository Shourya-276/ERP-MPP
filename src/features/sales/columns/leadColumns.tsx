import React from 'react';
import { ColumnDef } from '@/features/sales/types/salesTable';
import StatusBadge from '@/features/sales/table/StatusBadge';

export const leadColumns: ColumnDef[] = [
  {
    key: 'id',
    header: 'Sr. no',
    accessor: 'id',
    className: 'text-[11px] font-bold text-gray-400',
  },
  {
    key: 'date',
    header: 'Date',
    accessor: 'date',
    className: 'text-[13px] font-bold text-gray-600',
  },
  {
    key: 'name',
    header: 'Lead Name',
    accessor: 'name',
    cell: (item) => (
      <span className="text-sm font-black text-gray-900 hover:text-purple-600 transition-colors text-left inline-block">
        {String(item.name ?? '')}
      </span>
    ),
  },
  {
    key: 'contact',
    header: 'Contact No.',
    accessor: 'contact',
    className: 'text-xs font-bold text-gray-600',
  },
  {
    key: 'remarks',
    header: 'Remarks',
    accessor: 'remarks',
    className: 'leading-relaxed',
    cell: (item) => {
      const remarks = String(item.remarks ?? '');
      const parts = remarks ? remarks.split('\n') : [];
      return (
        <div>
          <span className="text-red-500 block text-xs font-black">{parts[0] || remarks}</span>
          {parts[1] && <span className="text-gray-400 block text-[10px] italic font-bold">{parts[1]}</span>}
        </div>
      );
    },
  },
  {
    key: 'source',
    header: 'Source',
    accessor: 'source',
    className: 'text-[13px] font-bold text-gray-600',
  },
  {
    key: 'status',
    header: 'Status',
    accessor: 'status',
    align: 'center',
    cell: (item) => <StatusBadge status={String(item.status ?? '')} variant="lead" />,
  },
];

export default leadColumns;

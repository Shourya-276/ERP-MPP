import React from 'react';
import { ColumnDef } from '@/features/sales/types/salesTable';
import StatusBadge from '@/features/sales/table/StatusBadge';
import { Button } from '@/components/ui/button';
import { Eye, Download, Printer } from 'lucide-react';

export function getRevisitColumns(
  onOpenCostSheet?: (item: Record<string, unknown>) => void
): ColumnDef[] {
  return [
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
      key: 'revisitDate',
      header: 'Revisit Date',
      accessor: 'revisitDate',
      className: 'text-xs font-bold text-gray-500',
    },
    {
      key: 'count',
      header: 'Revisit Count',
      accessor: 'count',
      align: 'center',
      className: 'text-xs font-bold text-gray-500',
    },
    {
      key: 'lastVisit',
      header: 'Last Visit Date',
      accessor: 'lastVisit',
      align: 'center',
      className: 'text-xs font-bold text-gray-500',
    },
    {
      key: 'status',
      header: 'Status',
      accessor: 'status',
      align: 'center',
      cell: (item) => <StatusBadge status={String(item.status ?? '')} variant="lead" />,
    },
    {
      key: 'costSheet',
      header: 'Cost sheet',
      align: 'center',
      cell: (item) => (
        <div className="flex items-center justify-center gap-2">
          <Button
            onClick={(e) => {
              e.stopPropagation();
              onOpenCostSheet?.(item);
            }}
            className="h-8 rounded-lg bg-[#5C3471] hover:bg-[#4A295C] text-white text-[10px] font-black uppercase px-3 shadow-md active:scale-95 transition-all"
          >
            Create Cost Sheet
          </Button>
          <button
            onClick={(e) => e.stopPropagation()}
            className="p-1.5 hover:bg-slate-100 rounded-lg text-gray-400 transition-colors"
            title="View Cost Sheet"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => e.stopPropagation()}
            className="p-1.5 hover:bg-slate-100 rounded-lg text-gray-400 transition-colors"
            title="Download Cost Sheet"
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => e.stopPropagation()}
            className="p-1.5 hover:bg-slate-100 rounded-lg text-gray-400 transition-colors"
            title="Print Cost Sheet"
          >
            <Printer className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];
}

export default getRevisitColumns;

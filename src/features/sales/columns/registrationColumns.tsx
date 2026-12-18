import React from 'react';
import { ColumnDef } from '@/features/sales/types/salesTable';
import StatusBadge from '@/features/sales/table/StatusBadge';
import { Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface RegisteredLeadItem {
  sr: string;
  client: string;
  contact: string;
  bookingDate?: string;
  regDate?: string;
  timeline?: string;
  firstVisitDate?: string;
  revisitDate?: string;
  revisitCount?: string;
  lastVisit?: string;
  requirement?: string;
  budget?: string;
  remarks?: string;
  registrationStage?: string;
  status: string;
}

export interface RegistrationActionHandlers<T = Record<string, unknown>> {
  onView?: (item: T, e: React.MouseEvent) => void;
  onUpdate?: (item: T, e: React.MouseEvent) => void;
}

function createActionColumn(handlers?: RegistrationActionHandlers): ColumnDef {
  return {
    key: 'action',
    header: 'Action',
    align: 'center',
    cell: (item) => {
      const isRegistered = item.status === 'Registered';
      const rowOnView = item.onView as ((row: Record<string, unknown>, e: React.MouseEvent) => void) | undefined;
      const rowOnUpdate = item.onUpdate as ((row: Record<string, unknown>, e: React.MouseEvent) => void) | undefined;
      return (
        <div className="flex justify-center">
          {isRegistered ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (handlers?.onView) {
                  handlers.onView(item, e);
                } else if (rowOnView) {
                  rowOnView(item, e);
                }
              }}
              className="flex items-center gap-1.5 text-[#412B63] hover:text-[#5C3471] text-[11px] font-black transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" /> View
            </button>
          ) : (
            <Button
              onClick={(e) => {
                e.stopPropagation();
                if (handlers?.onUpdate) {
                  handlers.onUpdate(item, e);
                } else if (rowOnUpdate) {
                  rowOnUpdate(item, e);
                }
              }}
              className="h-8 rounded-xl bg-[#412B63] hover:bg-[#5C3471] text-white text-[10px] font-black px-5 shadow-md active:scale-95 transition-all cursor-pointer"
            >
              Update
            </Button>
          )}
        </div>
      );
    },
  };
}

export function getRegisteredColumns(handlers?: RegistrationActionHandlers): ColumnDef[] {
  return [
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
      accessor: (item) => String(item.regDate ?? '-'),
      className: 'text-xs font-bold text-gray-700',
    },
    {
      key: 'timeline',
      header: 'Reg. Timeline',
      accessor: 'timeline',
      className: 'text-xs font-bold text-[#60337C]',
    },
    {
      key: 'firstVisitDate',
      header: 'First Visit Date',
      accessor: 'firstVisitDate',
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
      align: 'center',
      cell: (item) => <StatusBadge status={String(item.status ?? '')} variant="registration" />,
    },
    {
      key: 'registrationStage',
      header: 'Registration Stage',
      accessor: (item) => String(item.registrationStage ?? '-'),
      align: 'center',
      className: 'text-xs font-bold text-gray-500',
    },
    createActionColumn(handlers),
  ];
}

export function getPendingRegistrationColumns(handlers?: RegistrationActionHandlers): ColumnDef[] {
  return [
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
      className: 'text-xs font-bold text-[#60337C]',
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
      align: 'center',
      cell: (item) => <StatusBadge status={String(item.status ?? '')} variant="registration" />,
    },
    createActionColumn(handlers),
  ];
}

export const registeredColumns: ColumnDef[] = getRegisteredColumns();
export const pendingRegistrationColumns: ColumnDef[] = getPendingRegistrationColumns();

export function getRegistrationColumns(isReviewMode: boolean, handlers?: RegistrationActionHandlers): ColumnDef[] {
  return isReviewMode ? getPendingRegistrationColumns(handlers) : getRegisteredColumns(handlers);
}

export default registeredColumns;

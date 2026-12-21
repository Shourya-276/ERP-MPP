import React from 'react';
import { ColumnDef } from '@/features/sales/types/salesTable';
import { Badge } from '@/components/ui/badge';
import { Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface PaymentActionHandlers<T = Record<string, unknown>> {
  onView?: (item: T, e: React.MouseEvent) => void;
  onUpdate?: (item: T, e: React.MouseEvent) => void;
}

export function getPaymentColumns(handlers?: PaymentActionHandlers): ColumnDef[] {
  return [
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
      key: 'unit',
      header: 'Unit No',
      accessor: 'unit',
      align: 'center',
      className: 'text-xs font-black text-[#60337C]',
    },
    {
      key: 'loanProvider',
      header: 'Loan Provider',
      accessor: 'loanProvider',
      align: 'center',
      className: 'text-xs font-bold text-gray-700',
    },
    {
      key: 'ownContribution',
      header: 'Own Contribution',
      accessor: 'ownContribution',
      align: 'center',
      className: 'text-xs font-bold text-gray-700',
    },
    {
      key: 'bankLoan',
      header: 'Bank Loan',
      accessor: 'bankLoan',
      align: 'center',
      className: 'text-xs font-bold text-gray-700',
    },
    {
      key: 'receivable',
      header: 'Receivable',
      accessor: 'receivable',
      align: 'center',
      cell: (item) => (
        <div className="flex justify-center">
          <Badge className="bg-[#F15025] text-white border-none px-4 py-1.5 rounded-xl text-[10px] font-black shadow-lg shadow-orange-50 min-w-[52px] justify-center">
            {String(item.receivable ?? '')}
          </Badge>
        </div>
      ),
    },
    {
      key: 'received',
      header: 'Received',
      accessor: 'received',
      align: 'center',
      cell: (item) => (
        <div className="flex justify-center">
          <Badge className="bg-[#412B63] text-white border-none px-4 py-1.5 rounded-xl text-[10px] font-black shadow-lg shadow-purple-50 min-w-[52px] justify-center">
            {String(item.received ?? '')}
          </Badge>
        </div>
      ),
    },
    {
      key: 'action',
      header: 'Action',
      align: 'center',
      cell: (item) => {
        const isFullyReceived = item.received === '100%';
        const rowOnView = item.onView as ((row: Record<string, unknown>, e: React.MouseEvent) => void) | undefined;
        const rowOnUpdate = item.onUpdate as ((row: Record<string, unknown>, e: React.MouseEvent) => void) | undefined;
        return (
          <div className="flex justify-center">
            {isFullyReceived ? (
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
    },
  ];
}

export const paymentColumns: ColumnDef[] = getPaymentColumns();
export default paymentColumns;

import React from 'react';
import { ColumnDef } from '@/types/salesTable';
import { Badge } from '@/components/ui/badge';
import StatusBadge from '../table/StatusBadge';

export const paymentColumns: ColumnDef[] = [
  {
    key: 'sr',
    header: 'Sr. no',
    accessor: 'sr',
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
    className: 'text-xs font-black text-[#4A1D59]',
  },
  {
    key: 'loan',
    header: 'Loan Flag',
    accessor: 'loan',
    align: 'center',
    className: 'text-xs font-bold text-gray-700',
  },
  {
    key: 'mobile',
    header: 'Mobile No',
    accessor: 'mobile',
    align: 'center',
    className: 'text-xs font-bold text-gray-500',
  },
  {
    key: 'psf',
    header: 'PSF',
    accessor: 'psf',
    align: 'center',
    className: 'text-xs font-bold text-gray-700',
  },
  {
    key: 'avgValue',
    header: 'Avg Value',
    accessor: 'avgValue',
    align: 'center',
    className: 'text-xs font-bold text-gray-700',
  },
  {
    key: 'totalReceipts',
    header: 'Total Receipts',
    accessor: 'totalReceipts',
    align: 'center',
    className: 'text-xs font-black text-[#1a1a1a]',
  },
  {
    key: 'rcvdPercent',
    header: 'Rcvd(%)',
    accessor: 'rcvdPercent',
    align: 'center',
    cell: (item) => (
      <Badge className="bg-[#412B63] text-white border-none px-4 py-1.5 rounded-xl text-[10px] font-black shadow-lg shadow-purple-50">
        {item.rcvdPercent}
      </Badge>
    ),
  },
  {
    key: 'rcvdValue',
    header: 'Rcvd(₹)',
    accessor: 'rcvdValue',
    align: 'center',
    className: 'text-xs font-black text-[#1a1a1a]',
  },
  {
    key: 'rcvblPercent',
    header: 'Rcvbl(%)',
    accessor: 'rcvblPercent',
    align: 'center',
    cell: (item) => (
      <Badge className="bg-[#F15025] text-white border-none px-4 py-1.5 rounded-xl text-[10px] font-black shadow-lg shadow-orange-50">
        {item.rcvblPercent}
      </Badge>
    ),
  },
  {
    key: 'rcvblValue',
    header: 'Rcvbl(₹)',
    accessor: 'rcvblValue',
    align: 'center',
    className: 'text-xs font-black text-[#1a1a1a]',
  },
  {
    key: 'carParking',
    header: 'Car Parking',
    accessor: 'carParking',
    align: 'center',
    className: 'text-[10px] font-bold text-gray-400',
  },
  {
    key: 'bookingDate',
    header: 'Booking Date',
    accessor: 'bookingDate',
    align: 'center',
    className: 'text-xs font-bold text-gray-500',
  },
  {
    key: 'bank',
    header: 'Bank',
    accessor: 'bank',
    align: 'center',
    className: 'text-[10px] font-bold text-gray-400',
  },
  {
    key: 'status',
    header: 'Status',
    accessor: 'status',
    align: 'center',
    cell: (item) => <StatusBadge status={item.status} variant="payment" />,
  },
  {
    key: 'ledger',
    header: 'Ledger',
    accessor: 'ledger',
    align: 'center',
    className: 'text-[10px] font-bold text-gray-400',
  },
];

export default paymentColumns;

import type {
  CancellationColumnId,
  TlCancellationRecord,
} from '../../constants/tlCancellation.constants';

interface TlCancellationTableProps {
  records: TlCancellationRecord[];
  visibleColumns: CancellationColumnId[];
  onRowClick?: (record: TlCancellationRecord) => void;
}

const EXTRA_COLUMNS: Array<{
  id: CancellationColumnId;
  header: string;
  render: (r: TlCancellationRecord) => string;
}> = [
  { id: 'bookingDate', header: 'Booking Date', render: (r) => r.bookingDate },
  { id: 'monthYear', header: 'Month/Year', render: (r) => r.monthYear },
  { id: 'configuration', header: 'Configuration', render: (r) => r.configuration },
  { id: 'executive', header: 'Telecallers/Exe', render: (r) => r.executive },
  { id: 'cancellationDate', header: 'Cancellation Date', render: (r) => r.cancellationDate },
  { id: 'cancellationRemark', header: 'Cancellation Remark', render: (r) => r.cancellationRemark },
];

const TlCancellationTable = ({
  records,
  visibleColumns,
  onRowClick,
}: TlCancellationTableProps) => {
  const showSr = visibleColumns.includes('srNo');
  const activeExtras = EXTRA_COLUMNS.filter((c) => visibleColumns.includes(c.id));

  return (
    <div className="hidden md:block mt-2 overflow-x-auto pb-2">
      <table className="w-full min-w-[1080px] border-collapse text-left">
        <thead>
          <tr className="bg-[#FDF8FC] border-y border-gray-100">
            {showSr && <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap">Sr. no</th>}
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap">Customer Name</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Contact No</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Wing</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Floor</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Unit No</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Agreement Value</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">All Inclusive</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Reason for Cancellation</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Cancellation Source</th>
            {activeExtras.map((col) => (
              <th key={col.id} className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100 text-sm">
          {records.length === 0 ? (
            <tr>
              <td colSpan={9 + (showSr ? 1 : 0) + activeExtras.length} className="py-10 text-center text-gray-400">
                No cancelled leads match the selected filters.
              </td>
            </tr>
          ) : (
            records.map((row) => (
              <tr
                key={row.id}
                onClick={() => onRowClick?.(row)}
                className="hover:bg-[#FAF7FD]/60 transition-colors cursor-pointer"
              >
                {showSr && <td className="py-3.5 px-3 text-gray-700 font-medium">{row.srNo}</td>}
                <td className="py-3.5 px-3 text-[#1E142D] font-semibold whitespace-nowrap">{row.customerName}</td>
                <td className="py-3.5 px-3 text-center text-gray-700 whitespace-nowrap">{row.maskedContact}</td>
                <td className="py-3.5 px-3 text-center text-gray-700">{row.wing}</td>
                <td className="py-3.5 px-3 text-center text-gray-700">{row.floor}</td>
                <td className="py-3.5 px-3 text-center text-gray-800 font-medium whitespace-nowrap">{row.unitNo}</td>
                <td className="py-3.5 px-3 text-center text-gray-800 font-medium whitespace-nowrap">{row.agreementValue}</td>
                <td className="py-3.5 px-3 text-center text-gray-800 font-medium whitespace-nowrap">{row.allInclusive}</td>
                <td className="py-3.5 px-3 text-center text-gray-700 whitespace-nowrap">{row.reason}</td>
                <td className="py-3.5 px-3 text-center text-gray-700 whitespace-nowrap">{row.cancellationSource}</td>
                {activeExtras.map((col) => (
                  <td key={col.id} className="py-3.5 px-3 text-gray-600 whitespace-nowrap">
                    {col.render(row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TlCancellationTable;

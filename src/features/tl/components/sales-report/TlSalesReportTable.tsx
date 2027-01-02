import { cn } from '@/lib/utils';
import type {
  SalesReportColumnId,
  TlSalesReportRecord,
} from '../../constants/tlSalesReport.constants';

interface TlSalesReportTableProps {
  records: TlSalesReportRecord[];
  visibleColumns: SalesReportColumnId[];
  onRowClick?: (record: TlSalesReportRecord) => void;
}

const OPTIONAL_COLS: Array<{
  id: SalesReportColumnId;
  header: string;
  render: (r: TlSalesReportRecord) => string;
}> = [
  { id: 'projectName', header: 'Project Name', render: (r) => r.projectName },
  { id: 'bookingDate', header: 'Booking Date', render: (r) => r.bookingDate },
  { id: 'monthYear', header: 'Month/Year', render: (r) => r.monthYear },
  { id: 'firstApplicant', header: '1st Applicant', render: (r) => r.firstApplicant },
  { id: 'contactNo', header: 'Contact No.', render: (r) => r.contactNo },
  { id: 'wing', header: 'Wing', render: (r) => r.wing },
  { id: 'executive', header: 'Executive', render: (r) => r.executive },
  { id: 'bookedIn', header: 'Booked In', render: (r) => r.bookedIn },
  { id: 'remark', header: 'Remark', render: (r) => r.remark },
];

const TlSalesReportTable = ({
  records,
  visibleColumns,
  onRowClick,
}: TlSalesReportTableProps) => {
  const showSr = visibleColumns.includes('srNo');
  const activeExtras = OPTIONAL_COLS.filter((c) => visibleColumns.includes(c.id));

  return (
    <div className="hidden md:block mt-2 overflow-x-auto pb-2">
      <table className="w-full min-w-[1260px] border-collapse text-left">
        <thead>
          <tr className="bg-[#FDF8FC] border-y border-gray-100">
            {showSr && <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap">Sr. no</th>}
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap">Unit</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Status</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap">Source</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Floor</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Area Feet</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Area Mtr[A]</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Type</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">RR Year</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">RR Rate[B]</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">RR Factor[C]</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Market Value[A*B*1.1*C]</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Car Park Value[13.94*B*0.25]</th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-right whitespace-nowrap">Total</th>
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
              <td colSpan={13 + (showSr ? 1 : 0) + activeExtras.length} className="py-10 text-center text-gray-400">
                No sales report records match the selected filters.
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
                <td className="py-3.5 px-3 text-[#1E142D] font-semibold whitespace-nowrap">{row.unit}</td>
                <td className="py-3.5 px-3 text-center whitespace-nowrap">
                  <span
                    className={cn(
                      'inline-flex items-center justify-center min-w-[74px] px-3 py-0.5 rounded-full text-xs font-semibold border',
                      row.status === 'Booked'
                        ? 'bg-[#ECFDF5] border-[#86EFAC] text-[#15803D]'
                        : 'bg-[#FFFBEB] border-[#FDE047] text-[#CA8A04]'
                    )}
                  >
                    {row.status}
                  </span>
                </td>
                <td className="py-3.5 px-3 text-gray-700 whitespace-nowrap">{row.source}</td>
                <td className="py-3.5 px-3 text-center text-gray-700">{row.floor}</td>
                <td className="py-3.5 px-3 text-center text-gray-700">{row.areaFeet}</td>
                <td className="py-3.5 px-3 text-center text-gray-700">{row.areaMtr}</td>
                <td className="py-3.5 px-3 text-center text-gray-700 whitespace-nowrap">{row.type}</td>
                <td className="py-3.5 px-3 text-center text-gray-700 whitespace-nowrap">{row.rrYear}</td>
                <td className="py-3.5 px-3 text-center text-gray-700 whitespace-nowrap">{row.rrRate}</td>
                <td className="py-3.5 px-3 text-center text-gray-700">{row.rrFactor}</td>
                <td className="py-3.5 px-3 text-center text-gray-800 font-medium whitespace-nowrap">{row.marketValue}</td>
                <td className="py-3.5 px-3 text-center text-gray-800 font-medium whitespace-nowrap">{row.carParkValue}</td>
                <td className="py-3.5 px-3 text-right font-bold text-[#1E142D] whitespace-nowrap">{row.total}</td>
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

export default TlSalesReportTable;

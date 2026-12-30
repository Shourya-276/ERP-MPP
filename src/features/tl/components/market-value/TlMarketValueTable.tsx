import { cn } from '@/lib/utils';
import type {
  MarketValueColumnId,
  TlMarketValueRecord,
} from '../../constants/tlMarketValue.constants';

interface TlMarketValueTableProps {
  records: TlMarketValueRecord[];
  visibleColumns: MarketValueColumnId[];
  onRowClick?: (record: TlMarketValueRecord) => void;
}

const EXTRA_COLUMNS: Array<{
  id: MarketValueColumnId;
  header: string;
  render: (r: TlMarketValueRecord) => string;
}> = [
  { id: 'monthYear', header: 'Month/Year', render: (r) => r.monthYear },
  { id: 'date', header: 'Date', render: (r) => r.date },
  { id: 'name', header: 'Name', render: (r) => r.name },
  { id: 'wing', header: 'Wing', render: (r) => r.wing },
  { id: 'carpet', header: 'Carpet', render: (r) => r.carpet },
  { id: 'perSqFtRate', header: 'Per sq.ft Rate', render: (r) => r.perSqFtRate },
  { id: 'rateFixed', header: 'Rate Fixed', render: (r) => r.rateFixed },
  { id: 'excessDiff', header: 'Excess/Difference', render: (r) => r.excessDiff },
  { id: 'agreementValueDev', header: 'Agreement Value (Dev)', render: (r) => r.agreementValueDev },
  { id: 'remark', header: 'Remark', render: (r) => r.remark },
  { id: 'bookedInSoHo', header: 'Booked in SO/HO', render: (r) => r.bookedInSoHo },
];

const TlMarketValueTable = ({
  records,
  visibleColumns,
  onRowClick,
}: TlMarketValueTableProps) => {
  const showSr = visibleColumns.includes('srNo');
  const showUnit = visibleColumns.includes('unitNo');
  const activeExtras = EXTRA_COLUMNS.filter((c) => visibleColumns.includes(c.id));

  return (
    <div className="hidden md:block mt-2 overflow-x-auto pb-2">
      <table className="w-full min-w-[1220px] border-collapse text-left">
        <thead>
          <tr className="bg-[#FDF8FC] border-y border-gray-100">
            {showSr && <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap">Sr. no</th>}
            {showUnit && <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap">Unit</th>}
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">Status</th>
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
              <td colSpan={11 + activeExtras.length + (showSr ? 1 : 0) + (showUnit ? 1 : 0)} className="py-10 text-center text-gray-400">
                No market value entries match the selected filters.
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
                {showUnit && <td className="py-3.5 px-3 text-[#1E142D] font-semibold whitespace-nowrap">{row.unit}</td>}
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

export default TlMarketValueTable;

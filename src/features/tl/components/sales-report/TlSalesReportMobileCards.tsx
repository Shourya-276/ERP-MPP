import { cn } from '@/lib/utils';
import type { TlSalesReportRecord } from '../../constants/tlSalesReport.constants';

interface TlSalesReportMobileCardsProps {
  records: TlSalesReportRecord[];
  onCardClick?: (record: TlSalesReportRecord) => void;
}

const TlSalesReportMobileCards = ({
  records,
  onCardClick,
}: TlSalesReportMobileCardsProps) => {
  if (records.length === 0) {
    return (
      <div className="md:hidden bg-white rounded-2xl p-6 text-center text-sm text-gray-400 border border-gray-100">
        No sales report records match the selected filters.
      </div>
    );
  }

  return (
    <div className="md:hidden space-y-3">
      {records.map((row) => (
        <article
          key={row.id}
          onClick={() => onCardClick?.(row)}
          className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-2xs space-y-2.5 cursor-pointer"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs text-gray-400 font-medium">
                {row.source} • Floor {row.floor} • {row.type}
              </p>
              <h3 className="text-base font-bold text-[#1E142D]">
                {row.unit} — {row.firstApplicant}
              </h3>
              <p className="text-xs text-gray-500">
                {row.areaFeet} sq.ft ({row.areaMtr} sq.m) • RR {row.rrYear}
              </p>
            </div>
            <span
              className={cn(
                'px-3 py-0.5 rounded-full text-xs font-semibold border shrink-0',
                row.status === 'Booked'
                  ? 'bg-[#ECFDF5] border-[#86EFAC] text-[#15803D]'
                  : 'bg-[#FFFBEB] border-[#FDE047] text-[#CA8A04]'
              )}
            >
              {row.status}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-gray-100">
            <div>
              <p className="text-gray-400">Market Value</p>
              <p className="font-semibold text-gray-800">{row.marketValue}</p>
            </div>
            <div className="text-right">
              <p className="text-gray-400">Car Park Value</p>
              <p className="font-semibold text-gray-800">{row.carParkValue}</p>
            </div>
            <div>
              <p className="text-gray-400">RR Rate [B] × {row.rrFactor}</p>
              <p className="font-medium text-gray-700">{row.rrRate}</p>
            </div>
            <div className="text-right">
              <p className="text-gray-400">Total</p>
              <p className="font-bold text-[#4A1D59]">{row.total}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default TlSalesReportMobileCards;

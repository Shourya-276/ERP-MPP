import { useMemo } from 'react';
import { Car, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import type {
  SalesReportUnitCell,
  SalesReportUnitStatus,
} from '../../constants/tlSalesReport.constants';

interface TlSalesReportUnitGridProps {
  units: SalesReportUnitCell[];
  onSelectUnit: (unit: SalesReportUnitCell) => void;
}

const CELL_STYLE: Record<SalesReportUnitStatus, string> = {
  Booked: 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857] hover:bg-[#D1FAE5]',
  Hold: 'bg-[#FFFBEB] border-[#FDE68A] text-[#B45309] hover:bg-[#FEF3C7]',
  'Refuge Area': 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C]',
};

const TlSalesReportUnitGrid = ({
  units,
  onSelectUnit,
}: TlSalesReportUnitGridProps) => {
  const floors = useMemo(() => {
    const map = new Map<number, SalesReportUnitCell[]>();
    units.forEach((cell) => {
      map.set(cell.floor, [...(map.get(cell.floor) ?? []), cell]);
    });
    return Array.from(map.entries()).sort((a, b) => b[0] - a[0]);
  }, [units]);

  if (floors.length === 0) {
    return (
      <div className="px-5 py-8 text-center text-sm text-gray-400">
        No unit cards match the selected filters.
      </div>
    );
  }

  return (
    <div className="px-3 sm:px-5 pt-2 pb-3 space-y-2.5">
      {floors.map(([floor, rowCells]) => (
        <div
          key={floor}
          className="grid grid-cols-1 lg:grid-cols-[110px_1fr] gap-2.5 items-stretch"
        >
          <div className="rounded-xl bg-[#F7F1FF] border border-[#E9D8FD] px-3 py-2 flex items-center justify-center text-xs font-bold text-[#60337C]">
            FLOOR {floor}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
            {rowCells.map((cell) => (
              <button
                key={cell.id}
                type="button"
                disabled={cell.status === 'Refuge Area'}
                onClick={() => cell.status !== 'Refuge Area' && onSelectUnit(cell)}
                className={cn(
                  'rounded-xl border px-3 py-2 text-left transition-all min-h-[48px] flex flex-col justify-center',
                  CELL_STYLE[cell.status],
                  cell.status === 'Refuge Area' && 'items-center text-center cursor-default'
                )}
              >
                {cell.status === 'Refuge Area' ? (
                  <span className="text-[11px] font-extrabold tracking-wide">
                    REFUGE AREA
                  </span>
                ) : (
                  <>
                    <div className="flex items-center justify-between gap-1 w-full">
                      <span className="inline-flex items-center gap-1 text-xs font-bold">
                        <Info className="w-3 h-3 opacity-70" />
                        {cell.unitNo}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-gray-500">
                        {cell.isXl && 'XL'}
                        {cell.hasCar && <Car className="w-3.5 h-3.5" />}
                      </span>
                    </div>
                    {cell.ownerName && (
                      <span className="text-[10px] opacity-85 truncate mt-0.5">
                        {cell.ownerName}
                      </span>
                    )}
                  </>
                )}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TlSalesReportUnitGrid;

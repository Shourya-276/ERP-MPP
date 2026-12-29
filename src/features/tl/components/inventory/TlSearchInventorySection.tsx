import { RotateCcw } from 'lucide-react';
import { toast } from 'sonner';
import PreSalesColumnModifierPopover from '@/features/presales/components/leads/PreSalesColumnModifierPopover';
import { cn } from '@/lib/utils';
import { SEARCH_RESULT_COLUMN_OPTIONS } from '../../constants/tlInventory.constants';
import type {
  SearchInventoryRow,
  SearchResultColumnId,
} from '../../types/tlInventory.types';

interface TlSearchInventorySectionProps {
  floorFilter: string;
  onFloorChange: (val: string) => void;
  bhkFilter: string;
  onBhkChange: (val: string) => void;
  areaFilter: string;
  onAreaChange: (val: string) => void;
  onReset: () => void;
  rows: SearchInventoryRow[];
  visibleColumns: SearchResultColumnId[];
  onChangeVisibleColumns: (cols: SearchResultColumnId[]) => void;
  onExportCsv: () => void;
}

const CELL_RENDERERS: Record<
  SearchResultColumnId,
  { label: string; render: (r: SearchInventoryRow) => string | number }
> = {
  srNo: { label: 'Sr. no', render: (r) => r.srNo },
  buildingWing: { label: 'Building /Wing', render: (r) => r.buildingWing },
  unitNo: { label: 'Unit No.', render: (r) => r.unitNo },
  minRate: { label: 'Min Rate', render: (r) => r.minRate },
  unitType: { label: 'Unit Type', render: (r) => r.unitType },
  unitHolding: { label: 'Unit Holding', render: (r) => r.unitHolding },
  unitCategory: { label: 'Unit Category', render: (r) => r.unitCategory },
  unitArea: { label: 'Unit Area', render: (r) => r.unitArea },
  bookingStatus: { label: 'Booking Status', render: (r) => r.bookingStatus },
};

const TlSearchInventorySection = ({
  floorFilter,
  onFloorChange,
  bhkFilter,
  onBhkChange,
  areaFilter,
  onAreaChange,
  onReset,
  rows,
  visibleColumns,
  onChangeVisibleColumns,
  onExportCsv,
}: TlSearchInventorySectionProps) => {
  const orderedCols = SEARCH_RESULT_COLUMN_OPTIONS.filter((c) =>
    visibleColumns.includes(c.id)
  );

  const toggleCol = (id: SearchResultColumnId) => {
    onChangeVisibleColumns(
      visibleColumns.includes(id)
        ? visibleColumns.filter((c) => c !== id)
        : [...visibleColumns, id]
    );
  };

  const handleCopy = async () => {
    const text = rows
      .map((r) => `${r.srNo}\t${r.buildingWing}\t${r.unitNo}\t${r.unitType}\t${r.bookingStatus}`)
      .join('\n');
    await navigator.clipboard?.writeText(text);
    toast.success(`Copied ${rows.length} inventory rows.`);
  };

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center gap-2.5">
        <select
          aria-label="Select Floor"
          value={floorFilter}
          onChange={(e) => onFloorChange(e.target.value)}
          className="h-9 px-3 rounded-lg border border-gray-200 bg-white text-xs font-medium text-gray-700 min-w-[140px]"
        >
          <option value="All Floors">Select Floor</option>
          <option value="Floor 22">Floor 22</option>
          <option value="Floor 21">Floor 21</option>
          <option value="Floor 20">Floor 20</option>
          <option value="Floor 18">Floor 18</option>
          <option value="Floor 17">Floor 17</option>
        </select>

        <select
          aria-label="Select BHK"
          value={bhkFilter}
          onChange={(e) => onBhkChange(e.target.value)}
          className="h-9 px-3 rounded-lg border border-gray-200 bg-white text-xs font-medium text-gray-700 min-w-[115px]"
        >
          <option value="All BHK">All BHK</option>
          <option value="1 BHK">1 BHK</option>
          <option value="2 BHK">2 BHK</option>
          <option value="3 BHK">3 BHK</option>
        </select>

        <select
          aria-label="Select Area"
          value={areaFilter}
          onChange={(e) => onAreaChange(e.target.value)}
          className="h-9 px-3 rounded-lg border border-gray-200 bg-white text-xs font-medium text-gray-700 min-w-[110px]"
        >
          <option value="All Areas">All Areas</option>
          <option value="469">469</option>
          <option value="619">619</option>
          <option value="786">786</option>
        </select>

        <button
          type="button"
          onClick={onReset}
          className="h-9 px-3.5 rounded-lg bg-[#EBECEE] hover:bg-gray-200 text-xs font-semibold text-gray-700 inline-flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Search</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={handleCopy} className="h-8 px-4 rounded-lg bg-[#F5F5F7] hover:bg-gray-200 text-xs font-semibold text-gray-700">Copy</button>
        <button type="button" onClick={onExportCsv} className="h-8 px-4 rounded-lg bg-[#F5F5F7] hover:bg-gray-200 text-xs font-semibold text-gray-700">Excel</button>
        <button type="button" onClick={() => window.print()} className="h-8 px-4 rounded-lg bg-[#F5F5F7] hover:bg-gray-200 text-xs font-semibold text-gray-700">PDF</button>
        <button type="button" onClick={() => window.print()} className="h-8 px-4 rounded-lg bg-[#F5F5F7] hover:bg-gray-200 text-xs font-semibold text-gray-700">Print</button>
        <PreSalesColumnModifierPopover
          visibleColumns={visibleColumns}
          onToggleColumn={toggleCol}
          onClearAll={() => onChangeVisibleColumns([])}
          onSelectAll={() => onChangeVisibleColumns(SEARCH_RESULT_COLUMN_OPTIONS.map((c) => c.id))}
          options={SEARCH_RESULT_COLUMN_OPTIONS}
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-100">
        <table className="w-full min-w-[780px] text-left border-collapse">
          <thead>
            <tr className="bg-[#FDF8FC] border-b border-gray-100">
              {orderedCols.map((col) => (
                <th key={col.id} className="py-2.5 px-3 text-xs font-bold text-[#4A1D59] whitespace-nowrap">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-xs">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={Math.max(1, orderedCols.length)} className="py-6 text-center text-gray-400">
                  No unsold/blocked units match the selected filters.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id} className="hover:bg-[#FAF7FD]/60">
                  {orderedCols.map((col) => (
                    <td key={col.id} className="py-2.5 px-3 text-gray-700 whitespace-nowrap font-medium">
                      {col.id === 'bookingStatus' ? (
                        <span
                          className={cn(
                            'inline-block px-4 py-0.5 rounded-md text-[11px] font-bold',
                            row.bookingStatus === 'UNSOLD'
                              ? 'bg-[#FFEAEA] text-[#EF4444]'
                              : 'bg-[#E0F2FE] text-[#2563EB]'
                          )}
                        >
                          {row.bookingStatus}
                        </span>
                      ) : (
                        CELL_RENDERERS[col.id].render(row)
                      )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-gray-600 font-medium">
        Showing {rows.length} of {rows.length} entries
      </p>
    </div>
  );
};

export default TlSearchInventorySection;

import { useMemo } from 'react';
import { Car, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import type {
  BhkFilterOption,
  InventoryUnitCell,
  UnitGridStatusFilter,
  UnitStatusType,
  WingId,
} from '../../types/tlInventory.types';
import TlUnitFilterBar from './TlUnitFilterBar';

interface TlUnitInventorySectionProps {
  activeWing: WingId;
  onSelectWing: (wing: WingId) => void;
  units: InventoryUnitCell[];
  searchQuery: string;
  onSearchChange: (val: string) => void;
  selectedBhk: BhkFilterOption[];
  onChangeBhk: (vals: BhkFilterOption[]) => void;
  selectedStatus: UnitGridStatusFilter[];
  onChangeStatus: (vals: UnitGridStatusFilter[]) => void;
  legendFilter: UnitStatusType | null;
  onToggleLegendFilter: (status: UnitStatusType | null) => void;
  onSelectUnit: (unit: InventoryUnitCell) => void;
}

const CELL_STYLES: Record<UnitStatusType, string> = {
  Unsold: 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857] hover:bg-[#D1FAE5]',
  Sold: 'bg-[#F1F5F9] border-[#CBD5E1] text-[#334155] hover:bg-[#E2E8F0]',
  'Sold (HO)': 'bg-[#E0F2FE] border-[#93C5FD] text-[#0369A1] hover:bg-[#BAE6FD]',
  Hold: 'bg-[#FFFBEB] border-[#FDE68A] text-[#B45309] hover:bg-[#FEF3C7]',
  Blocked: 'bg-[#F8FAFC] border-[#CBD5E1] text-[#1E293B] hover:bg-[#F1F5F9]',
  'Refuge Area': 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C]',
};

const TlUnitInventorySection = ({
  activeWing,
  onSelectWing,
  units,
  searchQuery,
  onSearchChange,
  selectedBhk,
  onChangeBhk,
  selectedStatus,
  onChangeStatus,
  legendFilter,
  onToggleLegendFilter,
  onSelectUnit,
}: TlUnitInventorySectionProps) => {
  const floors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matchesStatus = (cell: InventoryUnitCell) => {
      if (legendFilter && cell.status !== legendFilter) return false;
      if (selectedStatus.includes('All Status') || selectedStatus.length === 0) return true;
      if (selectedStatus.includes('Available') && cell.status === 'Unsold') return true;
      if (selectedStatus.includes('Sold') && (cell.status === 'Sold' || cell.status === 'Sold (HO)')) return true;
      if (selectedStatus.includes('Tenant') && cell.status === 'Hold') return true;
      if (selectedStatus.includes('Refuge Area') && cell.status === 'Refuge Area') return true;
      return false;
    };
    const matchesBhk = (cell: InventoryUnitCell) =>
      selectedBhk.includes('All Bhk Types') || selectedBhk.length === 0 || selectedBhk.includes(cell.bhk);

    const floorMap = new Map<number, InventoryUnitCell[]>();
    units.forEach((cell) => {
      const matchesQ = !q || cell.unitNo.toLowerCase().includes(q) || (cell.ownerName ?? '').toLowerCase().includes(q);
      if (matchesQ && matchesStatus(cell) && (cell.status === 'Refuge Area' || matchesBhk(cell))) {
        floorMap.set(cell.floor, [...(floorMap.get(cell.floor) ?? []), cell]);
      }
    });
    return Array.from(floorMap.entries()).sort((a, b) => b[0] - a[0]);
  }, [units, searchQuery, legendFilter, selectedStatus, selectedBhk]);

  return (
    <div className="space-y-4">
      <TlUnitFilterBar
        activeWing={activeWing}
        onSelectWing={onSelectWing}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        selectedBhk={selectedBhk}
        onChangeBhk={onChangeBhk}
        selectedStatus={selectedStatus}
        onChangeStatus={onChangeStatus}
        legendFilter={legendFilter}
        onToggleLegendFilter={onToggleLegendFilter}
      />

      <div className="rounded-2xl border border-gray-100 p-3 space-y-2.5 bg-white">
        {floors.length === 0 ? (
          <p className="py-8 text-center text-xs text-gray-400">No units match the selected filters.</p>
        ) : (
          floors.map(([floor, rowCells]) => (
            <div key={floor} className="grid grid-cols-1 lg:grid-cols-[110px_1fr] gap-2.5 items-stretch">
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
                      CELL_STYLES[cell.status],
                      cell.status === 'Refuge Area' && 'items-center text-center cursor-default'
                    )}
                  >
                    {cell.status === 'Refuge Area' ? (
                      <span className="text-[11px] font-extrabold tracking-wide">REFUGE AREA</span>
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
                          <span className="text-[10px] opacity-85 truncate mt-0.5">{cell.ownerName}</span>
                        )}
                      </>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TlUnitInventorySection;

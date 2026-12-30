import type {
  InventoryUnitCell,
  ParkingSlotItem,
  UnitStatusType,
  WingId,
} from '../types/tlInventory.types';

const WING_A_PATTERN: Array<{
  floor: number;
  cells: Array<{ status: UnitStatusType; xl?: boolean; car?: boolean; customNo?: string }>;
}> = [
  { floor: 22, cells: [{ status: 'Unsold' }, { status: 'Hold', car: true }, { status: 'Unsold' }, { status: 'Blocked', car: true }, { status: 'Unsold' }] },
  { floor: 21, cells: [{ status: 'Blocked', xl: true, car: true }, { status: 'Unsold' }, { status: 'Unsold' }, { status: 'Blocked', xl: true, car: true }, { status: 'Unsold' }] },
  { floor: 20, cells: [{ status: 'Hold', car: true }, { status: 'Blocked' }, { status: 'Unsold' }, { status: 'Blocked' }, { status: 'Sold (HO)' }] },
  { floor: 19, cells: [{ status: 'Hold' }, { status: 'Hold' }, { status: 'Unsold', customNo: 'A-1193' }, { status: 'Unsold' }, { status: 'Unsold' }] },
  { floor: 18, cells: [{ status: 'Refuge Area' }, { status: 'Sold (HO)', car: true }, { status: 'Sold (HO)', xl: true, car: true }, { status: 'Unsold' }, { status: 'Unsold' }] },
  { floor: 17, cells: [{ status: 'Hold' }, { status: 'Blocked' }, { status: 'Refuge Area' }, { status: 'Refuge Area' }, { status: 'Refuge Area' }] },
  { floor: 16, cells: [{ status: 'Refuge Area' }, { status: 'Blocked', xl: true, car: true }, { status: 'Blocked' }, { status: 'Blocked', car: true }, { status: 'Unsold' }] },
];

const buildWingCells = (wing: WingId, prefix: string, shift: number): InventoryUnitCell[] =>
  WING_A_PATTERN.flatMap((row) =>
    row.cells.map((cell, index) => {
      const idx = (index + shift) % row.cells.length;
      const spec = wing === 'Wing A' ? cell : row.cells[idx];
      const unitNo =
        spec.customNo && wing === 'Wing A'
          ? spec.customNo
          : `${prefix}-${row.floor}0${index + 1}`;
      const hasOwner = spec.status !== 'Unsold' && spec.status !== 'Refuge Area';

      return {
        id: `${wing}-${row.floor}-${index + 1}`,
        wing,
        floor: row.floor,
        unitNo,
        bhk: index % 3 === 0 ? '1 Bhk' : index % 3 === 1 ? '2 Bhk' : '3 Bhk',
        areaSqFt: index % 3 === 0 ? 469 : index % 3 === 1 ? 619 : 786,
        status: spec.status,
        ownerName: hasOwner
          ? row.floor === 22 && index === 1
            ? 'Mrs. Durgadevi Jaiswal'
            : "Mr. Sunil D'Souza"
          : undefined,
        mobile: hasOwner ? '9768225563' : undefined,
        email: hasOwner ? 'jaiambekiranastore4@gmail.com' : undefined,
        agreementValue: hasOwner ? '₹ 1,87,21,000' : undefined,
        projectLabel: 'Swastik Legacy',
        isXl: spec.xl,
        hasCar: spec.car,
      };
    })
  );

export const UNIT_INVENTORY_BY_WING: Record<WingId, InventoryUnitCell[]> = {
  'Wing A': buildWingCells('Wing A', 'A', 0),
  'Wing B': buildWingCells('Wing B', 'B', 1),
  'Wing C': buildWingCells('Wing C', 'C', 2),
};

export const UNIT_LEGEND_ITEMS: Array<{
  status: UnitStatusType;
  label: string;
  pillClass: string;
}> = [
  { status: 'Unsold', label: 'Unsold', pillClass: 'bg-[#C7F5DF] text-[#047857]' },
  { status: 'Sold', label: 'Sold', pillClass: 'bg-[#E2E8F0] text-[#475569]' },
  { status: 'Sold (HO)', label: 'Sold (HO)', pillClass: 'bg-[#BAE6FD] text-[#0369A1]' },
  { status: 'Hold', label: 'Hold', pillClass: 'bg-[#FEF08A] text-[#A16207]' },
  { status: 'Blocked', label: 'Blocked', pillClass: 'bg-[#E2E8F0] text-[#64748B]' },
  { status: 'Refuge Area', label: 'Refuge Area', pillClass: 'bg-[#FECDD3] text-[#BE123C]' },
];

export const PREMIUM_PARKING_SLOTS: ParkingSlotItem[] = Array.from(
  { length: 21 },
  (_, index) => ({
    id: `PM-${index + 1}`,
    code: 'A-706',
    tier: 'Premium',
    isXl: true,
    status: index < 3 ? 'Unsold' : index === 13 || index === 16 ? 'Sold' : 'Tenant',
  })
);

export const REGULAR_PARKING_SLOTS: ParkingSlotItem[] = Array.from(
  { length: 14 },
  (_, index) => ({
    id: `RG-${index + 1}`,
    code: 'A-706',
    tier: 'Regular',
    status: index % 4 === 0 ? 'Unsold' : 'Sold',
  })
);

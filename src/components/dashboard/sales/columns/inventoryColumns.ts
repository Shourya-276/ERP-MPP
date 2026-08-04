import { ColumnDef } from '@/types/salesTable';
import salesReportColumns from './salesReportColumns.tsx';

export interface InventoryItem {
  sr: string;
  unit: string;
  status: string;
  source: string;
  floor: string;
  areaFeet: string;
  areaMtr: string;
  type: string;
  rrYear: string;
  rrRate: string;
  rrFactor: string;
  marketVal: string;
  carPark: string;
  total: string;
}

export const inventoryColumns: ColumnDef<InventoryItem>[] = salesReportColumns;

export default inventoryColumns;

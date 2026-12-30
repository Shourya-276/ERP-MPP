import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { downloadCsvFile } from '@/features/presales/utils/presales.utils';
import {
  INITIAL_CUSTOMER_COMMENTS,
  INITIAL_LEDGER_TRANSACTIONS,
  INVENTORY_PROJECT_CONTEXTS,
  LEDGER_COLUMN_OPTIONS,
  SEARCH_INVENTORY_ROWS,
  SEARCH_RESULT_COLUMN_OPTIONS,
} from '../constants/tlInventory.constants';
import {
  PREMIUM_PARKING_SLOTS,
  REGULAR_PARKING_SLOTS,
  UNIT_INVENTORY_BY_WING,
} from '../constants/tlInventoryGrid.constants';
import type {
  BhkFilterOption,
  CustomerCommentRow,
  InventoryAccordionId,
  InventoryUnitCell,
  LedgerColumnId,
  LedgerTransactionRow,
  SearchResultColumnId,
  UnitGridStatusFilter,
  UnitStatusType,
  WingId,
} from '../types/tlInventory.types';

export function useTlInventory() {
  const [headerSearch, setHeaderSearch] = useState('');
  const [projectIndex, setProjectIndex] = useState(0);
  const [openAccordions, setOpenAccordions] = useState<InventoryAccordionId[]>([]);
  const [isSummaryModalOpen, setIsSummaryModalOpen] = useState(false);

  const [selectedWings, setSelectedWings] = useState<string[]>([]);
  const [selectedFlats, setSelectedFlats] = useState<string[]>([]);
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);

  const [floorFilter, setFloorFilter] = useState('All Floors');
  const [bhkFilter, setBhkFilter] = useState('3 BHK');
  const [areaFilter, setAreaFilter] = useState('786');
  const [visibleSearchCols, setVisibleSearchCols] = useState<SearchResultColumnId[]>(
    SEARCH_RESULT_COLUMN_OPTIONS.map((c) => c.id)
  );

  const [activeWing, setActiveWing] = useState<WingId>('Wing A');
  const [unitSearch, setUnitSearch] = useState('');
  const [selectedBhkFilters, setSelectedBhkFilters] = useState<BhkFilterOption[]>(['2 Bhk']);
  const [selectedStatusFilters, setSelectedStatusFilters] = useState<UnitGridStatusFilter[]>(['All Status']);
  const [legendFilter, setLegendFilter] = useState<UnitStatusType | null>(null);

  const [selectedUnit, setSelectedUnit] = useState<InventoryUnitCell | null>(null);
  const [isReceiptsOpen, setIsReceiptsOpen] = useState(false);
  const [isLedgerOpen, setIsLedgerOpen] = useState(false);
  const [ledgerTab, setLedgerTab] = useState<'ledger' | 'import-pending'>('ledger');
  const [visibleLedgerCols, setVisibleLedgerCols] = useState<LedgerColumnId[]>(
    LEDGER_COLUMN_OPTIONS.map((c) => c.id)
  );
  const [activeNoteRow, setActiveNoteRow] = useState<LedgerTransactionRow | null>(null);
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [comments, setComments] = useState<CustomerCommentRow[]>(INITIAL_CUSTOMER_COMMENTS);
  const [isCostSheetOpen, setIsCostSheetOpen] = useState(false);
  const [parkingFilter, setParkingFilter] = useState<'All' | 'Unsold' | 'Sold' | 'Tenant'>('All');

  const toggleAccordion = (id: InventoryAccordionId) => {
    setOpenAccordions((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleMultiOption = (
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    value: string
  ) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const dynamicPricingStats = useMemo(() => {
    const factor =
      selectedWings.length === 0 && selectedFlats.length === 0 && selectedAreas.length === 0
        ? 1
        : Math.max(1, selectedWings.length + selectedFlats.length + selectedAreas.length);
    const total = Math.max(12, Math.round(50 / factor));
    const unsold = Math.max(4, Math.round(24 / factor));
    const blocked = Math.max(2, Math.round(12 / factor));
    const hold = Math.max(1, Math.round(8 / factor));
    const sold = Math.max(2, Math.round(12 / factor));
    return { total, unsold, blocked, hold, sold };
  }, [selectedWings, selectedFlats, selectedAreas]);

  const filteredSearchRows = useMemo(() => {
    const q = headerSearch.trim().toLowerCase();
    return SEARCH_INVENTORY_ROWS.filter((row) => {
      if (floorFilter !== 'All Floors' && `Floor ${row.floor}` !== floorFilter) return false;
      if (bhkFilter !== 'All BHK' && row.bhkKey !== bhkFilter) return false;
      if (areaFilter !== 'All Areas' && String(row.unitArea) !== areaFilter) return false;
      if (q && !row.unitNo.toLowerCase().includes(q) && !row.unitType.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [floorFilter, bhkFilter, areaFilter, headerSearch]);

  const wingUnits = useMemo(() => UNIT_INVENTORY_BY_WING[activeWing], [activeWing]);

  const filteredParking = useMemo(() => {
    const filterFn = <T extends { status: 'Unsold' | 'Sold' | 'Tenant' }>(items: T[]) =>
      parkingFilter === 'All' ? items : items.filter((i) => i.status === parkingFilter);
    return {
      premium: filterFn(PREMIUM_PARKING_SLOTS),
      regular: filterFn(REGULAR_PARKING_SLOTS),
    };
  }, [parkingFilter]);

  const addComment = (comment: string, setReminder: boolean, date: string, time: string) => {
    const trimmed = comment.trim();
    if (!trimmed) return;
    setComments((prev) => [
      ...prev,
      {
        id: `CM-${Date.now()}`,
        comment: trimmed,
        status: 'Client',
        addedBy: 'Sara TL',
        addedDate: '29-12-2025 11:20',
        reminder: setReminder ? `${date} ${time}` : 'No',
        editable: true,
      },
    ]);
    toast.success('Comment added.');
  };

  const deleteComment = (id: string) => {
    setComments((prev) => prev.filter((item) => item.id !== id));
    toast.success('Comment removed.');
  };

  const exportSearchCsv = () => {
    const csv = ['Sr No,Building/Wing,Unit No,Min Rate,Unit Type,Holding,Category,Area,Status',
      ...filteredSearchRows.map((r) => `${r.srNo},${r.buildingWing},${r.unitNo},${r.minRate},${r.unitType},${r.unitHolding},${r.unitCategory},${r.unitArea},${r.bookingStatus}`),
    ].join('\n');
    downloadCsvFile(csv, 'tl-inventory-search.csv');
    toast.success('Exported search inventory to CSV.');
  };

  const exportLedgerCsv = () => {
    const csv = ['Sr,Date,Particulars,Vch Type,Debit,Credit,Receipt Type,Project',
      ...INITIAL_LEDGER_TRANSACTIONS.map((t) => `${t.sr},${t.date},"${t.particulars}",${t.vchType},"${t.debit}","${t.credit}",${t.receiptType},${t.project}`),
    ].join('\n');
    downloadCsvFile(csv, 'tl-ledger-transactions.csv');
    toast.success('Exported ledger transactions.');
  };

  return {
    headerSearch, setHeaderSearch,
    projectContext: INVENTORY_PROJECT_CONTEXTS[projectIndex],
    setProjectIndex,
    openAccordions, toggleAccordion,
    isSummaryModalOpen, setIsSummaryModalOpen,
    selectedWings, selectedFlats, selectedAreas,
    toggleWing: (v: string) => toggleMultiOption(setSelectedWings, v),
    toggleFlat: (v: string) => toggleMultiOption(setSelectedFlats, v),
    toggleArea: (v: string) => toggleMultiOption(setSelectedAreas, v),
    resetDynamicSearch: () => { setSelectedWings([]); setSelectedFlats([]); setSelectedAreas([]); },
    dynamicPricingStats,
    floorFilter, setFloorFilter, bhkFilter, setBhkFilter, areaFilter, setAreaFilter,
    resetInventorySearch: () => { setFloorFilter('All Floors'); setBhkFilter('All BHK'); setAreaFilter('All Areas'); },
    filteredSearchRows, visibleSearchCols, setVisibleSearchCols, exportSearchCsv,
    activeWing, setActiveWing, unitSearch, setUnitSearch,
    selectedBhkFilters, setSelectedBhkFilters,
    selectedStatusFilters, setSelectedStatusFilters,
    legendFilter, setLegendFilter, wingUnits,
    selectedUnit, setSelectedUnit,
    isReceiptsOpen, setIsReceiptsOpen,
    isLedgerOpen, setIsLedgerOpen, ledgerTab, setLedgerTab,
    visibleLedgerCols, setVisibleLedgerCols, exportLedgerCsv,
    activeNoteRow, setActiveNoteRow,
    isCommentsOpen, setIsCommentsOpen, comments, addComment, deleteComment,
    isCostSheetOpen, setIsCostSheetOpen,
    parkingFilter, setParkingFilter, filteredParking,
  };
}

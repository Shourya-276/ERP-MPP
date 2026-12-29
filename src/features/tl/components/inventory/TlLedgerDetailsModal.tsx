import { ChevronLeft, ChevronRight, Download, Eye } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import PreSalesColumnModifierPopover from '@/features/presales/components/leads/PreSalesColumnModifierPopover';
import { cn } from '@/lib/utils';
import {
  INITIAL_LEDGER_TRANSACTIONS,
  LEDGER_COLUMN_OPTIONS,
} from '../../constants/tlInventory.constants';
import type {
  InventoryUnitCell,
  LedgerColumnId,
  LedgerTransactionRow,
} from '../../types/tlInventory.types';
import TlLedgerSummaryCards from './TlLedgerSummaryCards';

interface TlLedgerDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  unit: InventoryUnitCell | null;
  activeTab: 'ledger' | 'import-pending';
  onChangeTab: (tab: 'ledger' | 'import-pending') => void;
  visibleColumns: LedgerColumnId[];
  onChangeVisibleColumns: (cols: LedgerColumnId[]) => void;
  onExportCsv: () => void;
  onOpenNote: (row: LedgerTransactionRow) => void;
}

const TlLedgerDetailsModal = ({
  isOpen,
  onClose,
  unit,
  activeTab,
  onChangeTab,
  visibleColumns,
  onChangeVisibleColumns,
  onExportCsv,
  onOpenNote,
}: TlLedgerDetailsModalProps) => {
  const showCol = (id: LedgerColumnId) => visibleColumns.includes(id);
  const toggleCol = (id: LedgerColumnId) =>
    onChangeVisibleColumns(
      visibleColumns.includes(id)
        ? visibleColumns.filter((c) => c !== id)
        : [...visibleColumns, id]
    );

  const clientTitle = unit?.ownerName ? unit.ownerName : 'Nishant SINGH';
  const unitCode = unit?.unitNo ?? 'A-2001';

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-5xl max-h-[92vh] overflow-y-auto p-6 rounded-2xl bg-white">
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-[#1E142D]">Ledger Details</h2>
            <p className="text-xs text-gray-400">View and manage ledger transactions</p>
          </div>

          <TlLedgerSummaryCards
            unitCode={unitCode}
            clientTitle={clientTitle}
            onExportCsv={onExportCsv}
          />

          <div className="rounded-xl border border-gray-100 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-[#1E142D]">Transactions</h3>
                <p className="text-[11px] text-gray-400">Recent ledger activity</p>
              </div>
              <div className="flex items-center gap-2">
                <PreSalesColumnModifierPopover
                  visibleColumns={visibleColumns}
                  onToggleColumn={toggleCol}
                  onClearAll={() => onChangeVisibleColumns([])}
                  onSelectAll={() => onChangeVisibleColumns(LEDGER_COLUMN_OPTIONS.map((c) => c.id))}
                  options={LEDGER_COLUMN_OPTIONS}
                />
                <button
                  type="button"
                  onClick={onExportCsv}
                  className="h-9 px-3 rounded-lg border border-[#E2D4F0] bg-[#FAF7FD] hover:bg-[#F3EBF9] text-xs font-semibold text-[#60337C] inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Excel</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4 border-b border-gray-100 text-xs font-semibold">
              <button
                type="button"
                onClick={() => onChangeTab('ledger')}
                className={cn(
                  'pb-2 border-b-2 transition-colors',
                  activeTab === 'ledger' ? 'border-[#60337C] text-[#60337C]' : 'border-transparent text-gray-400'
                )}
              >
                Ledger
              </button>
              <button
                type="button"
                onClick={() => onChangeTab('import-pending')}
                className={cn(
                  'pb-2 border-b-2 inline-flex items-center gap-1.5 transition-colors',
                  activeTab === 'import-pending' ? 'border-[#60337C] text-[#60337C]' : 'border-transparent text-gray-400'
                )}
              >
                <span>Import Pending</span>
                <span className="w-4 h-4 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center">
                  3
                </span>
              </button>
            </div>

            {activeTab === 'import-pending' ? (
              <div className="py-10 text-center text-xs text-gray-400">No data available in table</div>
            ) : (
              <div className="overflow-x-auto rounded-lg border border-gray-100">
                <table className="w-full min-w-[780px] text-left text-xs">
                  <thead>
                    <tr className="bg-[#FDF8FC] border-b border-gray-100 text-gray-500 font-semibold">
                      <th className="py-2.5 px-3 w-8"><input type="checkbox" aria-label="Select all transactions" className="rounded accent-[#60337C]" /></th>
                      {showCol('sr') && <th className="py-2.5 px-3">Sr</th>}
                      {showCol('date') && <th className="py-2.5 px-3">Date</th>}
                      {showCol('particulars') && <th className="py-2.5 px-3">Particulars</th>}
                      {showCol('vchType') && <th className="py-2.5 px-3">Vch Type</th>}
                      {showCol('debit') && <th className="py-2.5 px-3 text-right">Debit</th>}
                      {showCol('credit') && <th className="py-2.5 px-3 text-right">Credit</th>}
                      {showCol('receiptType') && <th className="py-2.5 px-3">Receipt Type</th>}
                      {showCol('vchNo') && <th className="py-2.5 px-3">Vch No</th>}
                      {showCol('project') && <th className="py-2.5 px-3">Project</th>}
                      {showCol('action') && <th className="py-2.5 px-3 text-center">Action</th>}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {INITIAL_LEDGER_TRANSACTIONS.map((row) => (
                      <tr key={row.id} className="hover:bg-[#FAF7FD]/60">
                        <td className="py-2.5 px-3"><input type="checkbox" aria-label={`Select transaction ${row.sr}`} className="rounded accent-[#60337C]" /></td>
                        {showCol('sr') && <td className="py-2.5 px-3">{row.sr}</td>}
                        {showCol('date') && <td className="py-2.5 px-3 whitespace-nowrap">{row.date}</td>}
                        {showCol('particulars') && <td className="py-2.5 px-3 max-w-[230px] truncate font-medium text-[#1E142D]">{row.particulars}</td>}
                        {showCol('vchType') && <td className="py-2.5 px-3"><span className="px-2 py-0.5 rounded border border-gray-200 text-[11px]">{row.vchType}</span></td>}
                        {showCol('debit') && <td className="py-2.5 px-3 text-right font-semibold">{row.debit}</td>}
                        {showCol('credit') && <td className="py-2.5 px-3 text-right font-semibold text-emerald-600">{row.credit}</td>}
                        {showCol('receiptType') && <td className="py-2.5 px-3"><span className="px-2 py-0.5 rounded border border-gray-200 text-[11px]">{row.receiptType}</span></td>}
                        {showCol('vchNo') && <td className="py-2.5 px-3">{row.vchNo}</td>}
                        {showCol('project') && <td className="py-2.5 px-3 whitespace-nowrap">{row.project}</td>}
                        {showCol('action') && (
                          <td className="py-2.5 px-3 text-center">
                            <button type="button" aria-label={`View notes for transaction ${row.sr}`} onClick={() => onOpenNote(row)} className="w-7 h-7 rounded-md bg-[#60337C] hover:bg-[#4D2666] text-white inline-flex items-center justify-center">
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
              <div className="flex flex-wrap items-center gap-6">
                <div><p className="text-[11px] text-gray-400">Current Balance</p><p className="font-bold text-[#1E142D]">{activeTab === 'import-pending' ? '0' : '11,51,000'}</p></div>
                <div><p className="text-[11px] text-gray-400">Opening Balance</p><p className="font-bold text-[#1E142D]">0</p></div>
                <div>
                  <p className="text-[11px] text-gray-400">Closing Balance</p>
                  <span className={cn('inline-block px-2.5 py-0.5 rounded font-bold', activeTab === 'import-pending' ? 'text-[#1E142D]' : 'bg-[#6EE7B7] text-[#065F46]')}>
                    {activeTab === 'import-pending' ? '0' : '₹ 11,51,000'}
                  </span>
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <button type="button" className="h-7 px-2.5 rounded border border-gray-200 text-gray-500 inline-flex items-center gap-1"><ChevronLeft className="w-3 h-3" /> Previous</button>
                <span className="w-7 h-7 rounded bg-[#60337C] text-white font-bold flex items-center justify-center">1</span>
                <button type="button" className="h-7 px-2.5 rounded border border-gray-200 text-gray-500 inline-flex items-center gap-1">Next <ChevronRight className="w-3 h-3" /></button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TlLedgerDetailsModal;

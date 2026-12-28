import { Download, RotateCcw } from 'lucide-react';
import PreSalesColumnModifierPopover from '@/features/presales/components/leads/PreSalesColumnModifierPopover';
import PreSalesLeadsFilterPopover from '@/features/presales/components/leads/PreSalesLeadsFilterPopover';
import PreSalesTableSearch from '@/features/presales/components/PreSalesTableSearch';
import type {
  LeadFilterSectionKey,
  PreSalesLeadColumnId,
  PreSalesLeadFilterState,
  PreSalesLeadRecord,
} from '@/features/presales/types/presalesLeads.types';
import { cn } from '@/lib/utils';

interface TlSimpleLeadTableProps {
  title: string;
  leads: PreSalesLeadRecord[];
  searchQuery: string;
  onSearchChange: (val: string) => void;
  visibleColumns: PreSalesLeadColumnId[];
  onToggleColumn: (col: PreSalesLeadColumnId) => void;
  onClearColumns: () => void;
  onSelectAllColumns: () => void;
  filters: PreSalesLeadFilterState;
  onChangeFilter: (key: LeadFilterSectionKey, value: string) => void;
  onResetFilters: () => void;
  onDownloadExcel: () => void;
  onRowClick?: (lead: PreSalesLeadRecord) => void;
  actionLabel?: string;
  onRowAction?: (lead: PreSalesLeadRecord) => void;
  accentBorder?: boolean;
}

const TlSimpleLeadTable = ({
  title,
  leads,
  searchQuery,
  onSearchChange,
  visibleColumns,
  onToggleColumn,
  onClearColumns,
  onSelectAllColumns,
  filters,
  onChangeFilter,
  onResetFilters,
  onDownloadExcel,
  onRowClick,
  actionLabel,
  onRowAction,
  accentBorder = false,
}: TlSimpleLeadTableProps) => {
  return (
    <section
      className={cn(
        'bg-white rounded-2xl border shadow-2xs pb-3 space-y-3',
        accentBorder ? 'border-[#F4A5AE]' : 'border-gray-100'
      )}
    >
      <div className="pt-4 px-4 sm:px-5 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-[#1E142D]">{title}</h2>
          <PreSalesTableSearch value={searchQuery} onChange={onSearchChange} />
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2">
          <PreSalesColumnModifierPopover
            visibleColumns={visibleColumns}
            onToggleColumn={onToggleColumn}
            onClearAll={onClearColumns}
            onSelectAll={onSelectAllColumns}
          />
          <PreSalesLeadsFilterPopover
            filters={filters}
            onChangeFilter={onChangeFilter}
            onResetFilters={onResetFilters}
          />
          <button
            type="button"
            onClick={onDownloadExcel}
            className="h-9 px-3.5 rounded-lg border border-[#E2D4F0] bg-[#FAF7FD] hover:bg-[#F3EBF9] text-sm font-semibold text-[#60337C] inline-flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Excel</span>
          </button>
        </div>
      </div>

      {/* Desktop / Tablet Table */}
      <div className="hidden md:block overflow-x-auto pb-2">
        <table className="w-full min-w-[780px] border-collapse text-left">
          <thead>
            <tr className="bg-[#FDF8FC] border-y border-gray-100 text-[13px] font-bold text-[#4A1D59]">
              <th className="py-3 px-4">Sr. no</th>
              <th className="py-3 px-4">Date</th>
              <th className="py-3 px-4">Lead Name</th>
              <th className="py-3 px-4">Contact No.</th>
              <th className="py-3 px-4">Remarks</th>
              <th className="py-3 px-4">Source</th>
              {actionLabel && <th className="py-3 px-4 text-center">Action</th>}
            </tr>
          </thead>
          <tbody>
            {leads.length === 0 ? (
              <tr>
                <td colSpan={actionLabel ? 7 : 6} className="py-10 text-center text-sm text-gray-400">
                  No records found.
                </td>
              </tr>
            ) : (
              leads.map((lead) => (
                <tr
                  key={lead.id}
                  onClick={onRowClick ? () => onRowClick(lead) : undefined}
                  className={cn(
                    'border-b border-dashed border-[#CBD5E1] hover:bg-[#FAF7FD]/60 transition-colors text-sm',
                    onRowClick && 'cursor-pointer'
                  )}
                >
                  <td className="py-3 px-4 font-medium text-gray-700">{lead.srNo}</td>
                  <td className="py-3 px-4 text-gray-700">{lead.date}</td>
                  <td className="py-3 px-4 font-medium text-gray-800">{lead.leadName}</td>
                  <td className="py-3 px-4 text-gray-700">{lead.contactNo}</td>
                  <td className="py-3 px-4 font-semibold text-red-500">{lead.remarksTitle}</td>
                  <td className="py-3 px-4 text-gray-700">{lead.source}</td>
                  {actionLabel && onRowAction && (
                    <td className="py-2.5 px-4 text-center">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRowAction(lead);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#86C948] hover:bg-[#76B83A] text-white text-xs font-semibold transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>{actionLabel}</span>
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden px-3 space-y-2.5">
        {leads.map((lead) => (
          <div
            key={lead.id}
            onClick={onRowClick ? () => onRowClick(lead) : undefined}
            className="rounded-xl border border-gray-100 p-3 space-y-1.5 text-[13px]"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#1E142D]">{lead.leadName}</span>
              <span className="text-xs text-gray-400">{lead.srNo} • {lead.date}</span>
            </div>
            <p className="text-gray-600">{lead.contactNo} • {lead.source}</p>
            <div className="flex items-center justify-between pt-1">
              <span className="font-semibold text-red-500">{lead.remarksTitle}</span>
              {actionLabel && onRowAction && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRowAction(lead);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#86C948] text-white text-xs font-semibold"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{actionLabel}</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TlSimpleLeadTable;

import { Download, Search } from 'lucide-react';
import PreSalesColumnModifierPopover from '@/features/presales/components/leads/PreSalesColumnModifierPopover';
import PreSalesTableSearch from '@/features/presales/components/PreSalesTableSearch';
import SiteVisitFilterPopover from '@/features/presales/components/site-visit/SiteVisitFilterPopover';
import type {
  SiteVisitFilterKey,
  SiteVisitFilterState,
} from '@/features/presales/types/presalesSiteVisit.types';
import { cn } from '@/lib/utils';
import {
  SALES_REPORT_COLUMN_OPTIONS,
  type SalesReportColumnId,
  type SalesReportUnitStatus,
  type SalesReportViewMode,
} from '../../constants/tlSalesReport.constants';

interface TlSalesReportToolbarProps {
  viewMode: SalesReportViewMode;
  onToggleViewMode: () => void;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  visibleColumns: SalesReportColumnId[];
  onToggleColumn: (col: SalesReportColumnId) => void;
  onClearColumns: () => void;
  onSelectAllColumns: () => void;
  filters: SiteVisitFilterState;
  onToggleFilterOption: (key: SiteVisitFilterKey, option: string) => void;
  onResetFilters: () => void;
  unitStatusFilter: SalesReportUnitStatus | null;
  onToggleUnitStatusFilter: (status: SalesReportUnitStatus | null) => void;
  onDownloadExcel: () => void;
}

const UNIT_LEGEND: Array<{ status: SalesReportUnitStatus; cls: string }> = [
  { status: 'Booked', cls: 'bg-[#C7F5DF] text-[#047857]' },
  { status: 'Hold', cls: 'bg-[#FEF08A] text-[#A16207]' },
  { status: 'Refuge Area', cls: 'bg-[#FECDD3] text-[#BE123C]' },
];

const TlSalesReportToolbar = (props: TlSalesReportToolbarProps) => {
  const isUnitView = props.viewMode === 'unit';

  return (
    <div className="space-y-3">
      <div className="hidden md:block pt-4 px-5 space-y-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-[#1E142D] shrink-0">
            {isUnitView ? 'Unit Wise Table' : 'Inventory Table'}
          </h2>
          <PreSalesTableSearch value={props.searchQuery} onChange={props.onSearchChange} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {isUnitView &&
              UNIT_LEGEND.map((item) => (
                <button
                  key={item.status}
                  type="button"
                  onClick={() =>
                    props.onToggleUnitStatusFilter(
                      props.unitStatusFilter === item.status ? null : item.status
                    )
                  }
                  className={cn(
                    'px-3.5 py-1 rounded-full text-xs font-bold transition-all',
                    item.cls,
                    props.unitStatusFilter === item.status && 'ring-2 ring-[#4A1D59] ring-offset-1'
                  )}
                >
                  {item.status}
                </button>
              ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <PreSalesColumnModifierPopover
              visibleColumns={props.visibleColumns}
              onToggleColumn={props.onToggleColumn}
              onClearAll={props.onClearColumns}
              onSelectAll={props.onSelectAllColumns}
              options={SALES_REPORT_COLUMN_OPTIONS}
            />
            <SiteVisitFilterPopover
              filters={props.filters}
              onToggleFilterOption={props.onToggleFilterOption}
              onResetFilters={props.onResetFilters}
            />
            <button
              type="button"
              onClick={props.onToggleViewMode}
              className="h-9 px-3.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-sm font-semibold text-gray-700"
            >
              {isUnitView ? 'View Table Wise' : 'View Unit Wise'}
            </button>
            <button
              type="button"
              onClick={props.onDownloadExcel}
              className="h-9 px-3.5 rounded-lg border border-[#E2D4F0] bg-[#FAF7FD] hover:bg-[#F3EBF9] text-sm font-semibold text-[#60337C] inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Excel</span>
            </button>
          </div>
        </div>
      </div>

      <div className="md:hidden space-y-2.5">
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={props.searchQuery}
            onChange={(e) => props.onSearchChange(e.target.value)}
            placeholder="Search by Lead Name, Lead ID"
            className="w-full h-10 pl-9 pr-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 placeholder:text-gray-400"
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <PreSalesColumnModifierPopover
            visibleColumns={props.visibleColumns}
            onToggleColumn={props.onToggleColumn}
            onClearAll={props.onClearColumns}
            onSelectAll={props.onSelectAllColumns}
            options={SALES_REPORT_COLUMN_OPTIONS}
          />
          <SiteVisitFilterPopover
            filters={props.filters}
            onToggleFilterOption={props.onToggleFilterOption}
            onResetFilters={props.onResetFilters}
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={props.onToggleViewMode}
            className="h-10 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-gray-700"
          >
            {isUnitView ? 'View Table Wise' : 'View Unit Wise'}
          </button>
          <button
            type="button"
            onClick={props.onDownloadExcel}
            className="h-10 rounded-xl bg-[#60337C] hover:bg-[#4E2866] text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            <span>Download Excel</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TlSalesReportToolbar;

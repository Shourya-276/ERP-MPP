import { Download, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';
import PreSalesLeadActionButtons from '@/features/presales/components/leads/PreSalesLeadActionButtons';
import type { RevisitColumnId } from '@/features/presales/types/presalesRevisit.types';
import {
  REVISIT_AFTER_REQ_COLS,
  REVISIT_BEFORE_REQ_COLS,
  REVISIT_COLUMN_RENDERERS,
  REVISIT_STATUS_BADGE_MAP,
  type TlRevisitRecord,
} from '../constants/tlRevisit.constants';

interface TlRevisitTableProps {
  records: TlRevisitRecord[];
  visibleColumns: RevisitColumnId[];
  onRevisitAction: (action: string, record: TlRevisitRecord) => void;
  onRowClick?: (record: TlRevisitRecord) => void;
  onOpenCostSheet: (record: TlRevisitRecord) => void;
  onDownloadCostSheet: (record: TlRevisitRecord) => void;
}

const TlRevisitTable = ({
  records,
  visibleColumns,
  onRevisitAction,
  onRowClick,
  onOpenCostSheet,
  onDownloadCostSheet,
}: TlRevisitTableProps) => {
  const beforeCols = REVISIT_BEFORE_REQ_COLS.filter((id) => visibleColumns.includes(id));
  const afterCols = REVISIT_AFTER_REQ_COLS.filter((id) => visibleColumns.includes(id));

  return (
    <div className="hidden md:block mt-2 overflow-x-auto pb-2">
      <table className="w-full min-w-[1160px] border-collapse text-left">
        <thead>
          <tr className="bg-[#FDF8FC] border-y border-gray-100">
            {beforeCols.map((colId) => (
              <th
                key={colId}
                className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap"
              >
                {REVISIT_COLUMN_RENDERERS[colId].header}
              </th>
            ))}
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap">
              Requirement
            </th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap">
              Budget
            </th>
            {afterCols.map((colId) => (
              <th
                key={colId}
                className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap"
              >
                {REVISIT_COLUMN_RENDERERS[colId].header}
              </th>
            ))}
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">
              Status
            </th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">
              Cost sheet
            </th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">
              Actions
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {records.length === 0 ? (
            <tr>
              <td
                colSpan={beforeCols.length + afterCols.length + 5}
                className="py-10 text-center text-sm text-gray-400"
              >
                No revisits match the selected filters.
              </td>
            </tr>
          ) : (
            records.map((record) => (
              <tr
                key={record.id}
                onClick={() => onRowClick?.(record)}
                className="hover:bg-[#FAF7FD]/60 transition-colors cursor-pointer"
              >
                {beforeCols.map((colId) => (
                  <td
                    key={colId}
                    className={cn(
                      'py-3.5 px-3 text-sm whitespace-nowrap',
                      colId === 'srNo'
                        ? 'text-gray-700 font-medium'
                        : colId === 'name'
                          ? 'text-[#1E142D] font-semibold'
                          : 'text-gray-600'
                    )}
                  >
                    {REVISIT_COLUMN_RENDERERS[colId].render(record)}
                  </td>
                ))}
                <td className="py-3.5 px-3 text-sm text-gray-700 whitespace-nowrap">
                  {record.requirements}
                </td>
                <td className="py-3.5 px-3 text-sm text-gray-700 whitespace-nowrap">
                  {record.budget}
                </td>
                {afterCols.map((colId) => (
                  <td
                    key={colId}
                    className="py-3.5 px-3 text-sm text-gray-600 whitespace-nowrap max-w-[200px] truncate"
                  >
                    {REVISIT_COLUMN_RENDERERS[colId].render(record)}
                  </td>
                ))}
                <td className="py-3.5 px-3 text-center whitespace-nowrap">
                  <span
                    className={cn(
                      'inline-flex items-center justify-center min-w-[96px] px-3 py-1 rounded-md text-xs font-semibold shadow-2xs',
                      REVISIT_STATUS_BADGE_MAP[record.status]
                    )}
                  >
                    {record.status}
                  </span>
                </td>
                <td
                  className="py-3.5 px-3 whitespace-nowrap"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenCostSheet(record)}
                      className="h-7 px-3 rounded-md bg-[#5C3471] hover:bg-[#49255C] text-white text-xs font-semibold shadow-2xs transition-colors"
                    >
                      Create Cost Sheet
                    </button>
                    <button
                      type="button"
                      aria-label={`View cost sheet for ${record.name}`}
                      onClick={() => onOpenCostSheet(record)}
                      className="p-1 text-[#4A1D59] hover:text-[#60337C] transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Download cost sheet for ${record.name}`}
                      onClick={() => onDownloadCostSheet(record)}
                      className="p-1 text-[#4A1D59] hover:text-[#60337C] transition-colors"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </td>
                <td
                  className="py-3.5 px-3 whitespace-nowrap"
                  onClick={(e) => e.stopPropagation()}
                >
                  <PreSalesLeadActionButtons
                    lead={{ id: record.srNo, leadName: record.name }}
                    onAction={(action) => onRevisitAction(action, record)}
                    showDelete
                  />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TlRevisitTable;

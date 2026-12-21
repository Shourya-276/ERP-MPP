import React from 'react';
import { SalesTableProps } from '@/features/sales/types/salesTable';
import TableHeader from './TableHeader';
import TablePagination from './TablePagination';
import TableEmptyState from './TableEmptyState';
import ActionButtons from './ActionButtons';
import { cn } from '@/lib/utils';

export function SalesTable<T = Record<string, unknown>>({
  title,
  titleClassName,
  columns,
  actions,
  data,
  onRowClick,
  searchPlaceholder,
  searchValue,
  onSearchChange,
  headerActions,
  filterTabs,
  totalEntries,
  currentPage,
  pageSize,
  onPageChange,
  emptyMessage,
  rowClassName,
  tableHeaderClassName,
  catClassName,
}: SalesTableProps<T>) {
  const hasActions = actions && actions.length > 0;
  const colSpan = columns.length + (hasActions ? 1 : 0);

  return (
    <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 p-6 relative">
      <TableHeader
        title={title}
        titleClassName={titleClassName}
        searchPlaceholder={searchPlaceholder}
        searchValue={searchValue}
        onSearchChange={onSearchChange}
        headerActions={headerActions}
        filterTabs={filterTabs}
        catClassName={catClassName}
      />

      <div className="overflow-x-auto rounded-[24px]">
        <table className="w-full border-separate border-spacing-0">
          <thead>
            <tr className={cn("bg-[#FBF2FF]/80 text-[#60337C] text-[11px] font-black uppercase tracking-widest border-b border-purple-100", tableHeaderClassName)}>
              {columns.map((col) => {
                const alignClass =
                  col.align === 'center' ? 'text-center' :
                    col.align === 'right' ? 'text-right' : 'text-left';

                return (
                  <th
                    key={col.key}
                    className={cn(
                      "py-3 px-6 border-b border-purple-50",
                      alignClass,
                      col.headerClassName
                    )}
                  >
                    {col.header}
                  </th>
                );
              })}
              {hasActions && (
                <th className="py-3 px-6 text-center border-b border-purple-50">
                  Action
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {data.length === 0 ? (
              <TableEmptyState message={emptyMessage} colSpan={colSpan} />
            ) : (
              data.map((item, index) => (
                <tr
                  key={index}
                  onClick={() => onRowClick?.(item, index)}
                  className={cn(
                    "group hover:bg-slate-50/50 transition-all",
                    onRowClick && "cursor-pointer",
                    rowClassName?.(item, index)
                  )}
                >
                  {columns.map((col) => {
                    let cellContent: React.ReactNode;
                    if (col.cell) {
                      cellContent = col.cell(item, index);
                    } else if (typeof col.accessor === 'function') {
                      cellContent = col.accessor(item, index);
                    } else if (col.accessor) {
                      cellContent = item[col.accessor] as React.ReactNode;
                    } else {
                      cellContent = null;
                    }

                    const alignClass =
                      col.align === 'center' ? 'text-center' :
                        col.align === 'right' ? 'text-right' : 'text-left';

                    return (
                      <td
                        key={col.key}
                        className={cn("py-3 px-6", alignClass, col.className)}
                      >
                        {cellContent}
                      </td>
                    );
                  })}

                  {hasActions && (
                    <td className="py-3 px-6 text-center">
                      <ActionButtons actions={actions} item={item} />
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <TablePagination
        totalEntries={totalEntries ?? (data.length > 0 ? data.length * 10 : 0)}
        currentPage={currentPage}
        pageSize={pageSize}
        onPageChange={onPageChange}
      />
    </div>
  );
}

export default SalesTable;

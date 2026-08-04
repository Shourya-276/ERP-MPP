import React from 'react';

interface TablePaginationProps {
  totalEntries?: number;
  currentPage?: number;
  pageSize?: number;
  onPageChange?: (page: number) => void;
}

export const TablePagination: React.FC<TablePaginationProps> = ({
  totalEntries = 145,
  currentPage = 1,
  pageSize = 10,
  onPageChange,
}) => {
  const start = totalEntries > 0 ? (currentPage - 1) * pageSize + 1 : 0;
  const end = Math.min(currentPage * pageSize, totalEntries);

  return (
    <div className="mt-8 flex items-center justify-between text-xs font-bold text-gray-400 px-6">
      <p>Showing {start} to {end} of {totalEntries} entries</p>
      <div className="flex items-center gap-2">
        <button 
          onClick={() => onPageChange?.(Math.max(1, currentPage - 1))}
          className="px-4 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors disabled:opacity-50"
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <button className="px-4 py-2 rounded-xl bg-[#4A1D59] text-white">
          {currentPage}
        </button>
        <button 
          onClick={() => onPageChange?.(currentPage + 1)}
          className="px-4 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
        >
          2
        </button>
        <button 
          onClick={() => onPageChange?.(currentPage + 1)}
          className="px-4 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default TablePagination;

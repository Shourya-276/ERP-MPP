interface ProjectTablePaginationProps {
  rowsPerPage: number;
  onRowsPerPageChange: (rows: number) => void;
  startIndex: number;
  endIndex: number;
  totalItems: number;
  safePage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const ProjectTablePagination = ({
  rowsPerPage,
  onRowsPerPageChange,
  startIndex,
  endIndex,
  totalItems,
  safePage,
  totalPages,
  onPageChange,
}: ProjectTablePaginationProps) => {
  return (
    <div className="px-5 py-3.5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4 text-xs text-gray-600">
      <div className="flex items-center gap-2">
        <span>Rows per page:</span>
        <select
          aria-label="Rows per page"
          value={rowsPerPage}
          onChange={(e) => onRowsPerPageChange(Number(e.target.value))}
          className="h-8 px-2.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-200"
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={25}>25</option>
        </select>
      </div>

      <div className="flex items-center gap-3 ml-auto">
        <span className="font-medium text-gray-500">
          {totalItems === 0 ? '0 of 0' : `${startIndex}-${endIndex} of ${totalItems}`}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={safePage <= 1 || totalItems === 0}
            onClick={() => onPageChange(safePage - 1)}
            className="px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          <button
            type="button"
            disabled={safePage >= totalPages || totalItems === 0}
            onClick={() => onPageChange(safePage + 1)}
            className="px-3 py-1.5 rounded-lg bg-[#4A1D59] text-white text-xs font-semibold hover:bg-[#60337C] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectTablePagination;

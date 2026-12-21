import { cn } from '@/lib/utils';

interface TeamMembersPaginationProps {
  rangeStart: number;
  rangeEnd: number;
  totalItems: number;
  safePage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const TeamMembersPagination = ({
  rangeStart,
  rangeEnd,
  totalItems,
  safePage,
  totalPages,
  onPageChange,
}: TeamMembersPaginationProps) => {
  return (
    <div className="px-4 py-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-500">
      <span>
        Showing {rangeStart}-{rangeEnd} of {totalItems} members
      </span>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={safePage <= 1}
          onClick={() => onPageChange(Math.max(1, safePage - 1))}
          className="h-8 px-3 rounded-lg border border-gray-200 bg-white text-xs font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40"
        >
          Previous
        </button>
        {Array.from({ length: totalPages }, (_, index) => index + 1).map(
          (page) => (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              className={cn(
                'w-8 h-8 rounded-lg text-xs font-semibold transition-colors',
                page === safePage
                  ? 'bg-[#60337C] text-white'
                  : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
              )}
            >
              {page}
            </button>
          )
        )}
        <button
          type="button"
          disabled={safePage >= totalPages}
          onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
          className="h-8 px-3 rounded-lg border border-gray-200 bg-white text-xs font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default TeamMembersPagination;

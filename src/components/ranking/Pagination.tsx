import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export const Pagination = ({
  currentPage, totalPages, totalItems, pageSize, onPageChange,
}: PaginationProps) => {
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);
  const visiblePages = [...new Set([
    1, totalPages, currentPage - 1, currentPage, currentPage + 1,
  ])].filter((page) => page >= 1 && page <= totalPages).sort((a, b) => a - b);

  return (
    <div className="flex flex-col gap-3 border-t border-slate-100 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs text-slate-500">Showing {startItem}–{endItem} of {totalItems} players</p>
      {totalPages > 0 && (
        <nav aria-label="Ranking pages" className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage <= 1}
            aria-label="Previous page"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={14} aria-hidden="true" />
          </button>
          {visiblePages.map((page, index) => (
            <span key={page} className="inline-flex items-center gap-1.5">
              {index > 0 && page - visiblePages[index - 1] > 1 && (
                page - visiblePages[index - 1] === 2 ? (
                  <button type="button" onClick={() => onPageChange(page - 1)} className="h-8 min-w-8 rounded-md border border-slate-200 text-xs">
                    {page - 1}
                  </button>
                ) : <span aria-hidden="true" className="px-1 text-slate-500">…</span>
              )}
              <button
                type="button"
                onClick={() => onPageChange(page)}
                aria-label={`Page ${page}`}
                aria-current={page === currentPage ? 'page' : undefined}
                className={`h-8 min-w-8 rounded-md px-2 text-xs font-semibold ${page === currentPage
                  ? 'bg-[#1a4c63] text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'}`}
              >
                {page}
              </button>
            </span>
          ))}
          <button
            type="button"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage >= totalPages}
            aria-label="Next page"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={14} aria-hidden="true" />
          </button>
        </nav>
      )}
    </div>
  );
};

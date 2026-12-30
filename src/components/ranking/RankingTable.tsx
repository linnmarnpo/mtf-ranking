import { Calendar, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { RankingPlayerRow } from './RankingPlayerRow';
import { useScrollPreservation } from '../../hooks/useScrollPreservation';
import type { RankingFilters, WeeklyRankingRow, RankingWeek } from '../../types/ranking';
import { Pagination } from './Pagination';

interface RankingTableProps {
  rows: WeeklyRankingRow[];
  categoryName?: string;
  gender: RankingFilters['gender'];
  week?: RankingWeek;
  isLoading?: boolean;
  isValidating?: boolean;
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

function formatDate(date: string): string {
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime())
    ? date
    : new Intl.DateTimeFormat('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(parsed);
}

export const RankingTable = ({
  rows,
  categoryName,
  gender,
  week,
  isLoading = false,
  isValidating = false,
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}: RankingTableProps) => {
  const [expandedPlayerId, setExpandedPlayerId] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const { wrapperRef, cardRef, reservedHeight, reserveSpace } = useScrollPreservation();

  const togglePlayer = (playerId: number) => {
    if (expandedPlayerId !== null) reserveSpace(reduceMotion ? 0 : 400);
    setExpandedPlayerId(expandedPlayerId === playerId ? null : playerId);
  };
  return (
    <div ref={wrapperRef} style={{ minHeight: reservedHeight ?? undefined, overflowAnchor: 'none' }} className="mx-auto mt-6 max-w-7xl">
      <div ref={cardRef} className="mx-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="px-6 py-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold tracking-tight text-ink">
                  {categoryName ?? 'All categories'} {gender} Rankings
                </h2>
                {isValidating && !isLoading && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
                    <RefreshCw size={10} className="animate-spin" aria-hidden="true" />
                    Updating
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-xs text-ink/60">
                {isLoading
                  ? 'Loading rankings...'
                  : `${totalItems} players ranked by tournament points`}
              </p>
            </div>
            {week && (
              <div className="inline-flex w-fit items-center gap-2 rounded-md border border-slate-200 bg-brand/10 px-3 py-1.5 text-xs font-medium text-brand-dark">
                <Calendar size={13} aria-hidden="true" />
                <span>Week of {formatDate(week.week_date)}</span>
              </div>
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-brand/15 text-xs font-semibold text-brand-dark">
                <th scope="col" className="w-16 py-3 pl-6 pr-2">#</th>
                <th scope="col" className="px-4 py-3">Player</th>
                <th scope="col" className="px-4 py-3" />
                <th scope="col" className="w-32 px-4 py-3 text-right">Player born</th>
                <th scope="col" className="w-32 py-3 pl-4 pr-6 text-right">Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                Array.from({ length: Math.min(pageSize, 5) }).map((_, index) => (
                  <tr key={index} className="animate-pulse">
                    <td className="py-3 pl-6 pr-2">
                      <div className="h-3.5 w-6 rounded bg-slate-200" />
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-3.5 w-40 rounded bg-slate-200" />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="ml-auto h-3.5 w-8 rounded bg-slate-200" />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="ml-auto h-3.5 w-12 rounded bg-slate-200" />
                    </td>
                    <td className="py-3 pl-4 pr-6 text-right">
                      <div className="ml-auto h-3.5 w-14 rounded bg-slate-200" />
                    </td>
                  </tr>
                ))
              ) : rows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-sm text-slate-500">
                    No rankings match these filters.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <RankingPlayerRow
                    key={row.id}
                    row={row}
                    expanded={expandedPlayerId === row.player.id}
                    onToggle={togglePlayer}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>

        {!isLoading && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            pageSize={pageSize}
            onPageChange={onPageChange}
          />
        )}
      </div>
    </div>
  );
};

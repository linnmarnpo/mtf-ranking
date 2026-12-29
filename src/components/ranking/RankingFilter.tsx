import { RotateCcw, Calendar, ChevronDown, Search } from 'lucide-react';
import type { RankingCategory, RankingFilters, RankingWeek } from '../../types/ranking';

const GENDERS = ['Male', 'Female'] as const;

interface RankingFilterProps {
    filters: RankingFilters;
    categories: RankingCategory[];
    weeks: RankingWeek[];
    onFiltersChange: (filters: RankingFilters) => void;
    onReset: () => void;
}

function formatWeek(date: string): string {
    const day = new Date(`${date.slice(0, 10)}T00:00:00Z`);
    if (Number.isNaN(day.getTime())) return date;
    // ISO weeks belong to the year containing their Thursday.
    day.setUTCDate(day.getUTCDate() + 4 - (day.getUTCDay() || 7));
    const year = day.getUTCFullYear();
    const yearStart = new Date(Date.UTC(year, 0, 1));
    const week = Math.ceil(((day.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
    return `Week ${week}, ${year}`;
}

export const RankingFilter = ({
  filters,
  categories,
  weeks,
  onFiltersChange,
  onReset,
}: RankingFilterProps) => {
  return (
    <section className="mx-auto mt-8 max-w-7xl">
      <div className="mx-6 rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="px-6 py-6">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-ink">Filter rankings</h2>
              <p className="mt-0.5 text-xs text-ink/60">Choose a division, ranking week, or player to view standings.</p>
            </div>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-ink transition-colors hover:bg-active-bg/50"
            >
              <RotateCcw size={13} className="text-active-text" aria-hidden="true" />
              Reset filters
            </button>
          </div>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-5">
            <div className="shrink-0">
              <span className="mb-2 block text-xs font-semibold text-ink">Gender</span>
              <div role="group" aria-label="Gender" className="inline-flex items-center rounded-lg border border-slate-200 bg-active-bg/60 p-0.5">
                {GENDERS.map((gender) => {
                  const isActive = filters.gender === gender;
                  return (
                    <button
                      key={gender}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => onFiltersChange({ ...filters, gender })}
                      className={['cursor-pointer rounded-md px-4.5 py-2 text-xs font-semibold transition-colors',
                        isActive ? 'bg-[#1a4c63] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'].join(' ')}
                    >
                      {gender}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="min-w-0">
              <span className="mb-2 block text-xs font-semibold text-ink">Ranking Category</span>
              <div role="group" aria-label="Ranking Category" className="inline-flex flex-wrap items-center rounded-lg border border-slate-200 bg-active-bg/60 p-0.5">
                {categories.map((category) => {
                  const isActive = filters.categoryId === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => onFiltersChange({ ...filters, categoryId: category.id })}
                      className={['cursor-pointer rounded-md px-4.5 py-2 text-xs font-semibold transition-colors',
                        isActive ? 'bg-[#1a4c63] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'].join(' ')}
                    >
                      {category.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="w-full lg:max-w-50">
              <label htmlFor="ranking-week" className="mb-2 block text-xs font-semibold text-ink">Ranking Week</label>
              <div className="relative">
                <Calendar size={14} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#1f566e]" />
                <select
                  id="ranking-week"
                  value={filters.rankingWeekId ?? ''}
                  disabled={weeks.length === 0}
                  onChange={(event) => onFiltersChange({ ...filters, rankingWeekId: Number(event.target.value) })}
                  className="w-full cursor-pointer appearance-none rounded-lg border border-slate-200 bg-white px-9 py-2.5 text-xs font-semibold text-ink outline-none transition-colors focus:border-[#1a4c63]"
                >
                  <option value="" disabled>Select a week</option>
                  {weeks.map((week) => <option key={week.id} value={week.id}>{formatWeek(week.week_date)}</option>)}
                </select>
                <ChevronDown size={14} aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500" />
              </div>
            </div>

            <div className="w-full lg:max-w-50">
              <label htmlFor="ranking-search" className="mb-2 block text-xs font-semibold text-ink">Search</label>
              <div className="relative">
                <Search size={14} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#1f566e]" />
                <input
                  id="ranking-search"
                  type="search"
                  value={filters.search}
                  onChange={(event) => onFiltersChange({ ...filters, search: event.target.value })}
                  placeholder="Search player name"
                  className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-xs text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-[#1a4c63]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

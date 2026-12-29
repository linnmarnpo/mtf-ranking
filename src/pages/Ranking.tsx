import { RankingFilter } from '../components/ranking/RankingFilter';
import { RankingHero } from '../components/ranking/RankingHero';
import { RankingTable } from '../components/ranking/RankingTable';
import { useRankings } from '../hooks/useRanking';

export const Ranking = () => {
  const {
    categories,
    weeks,
    filters,
    changeFilters,
    resetFilters,
    isLoading,
    isValidating,
    error,
    paginatedRankings,
    currentPage,
    totalPages,
    totalItems,
    pageSize,
    changePage,
  } = useRankings();

  return (
    <div className="min-h-[calc(100vh-4.375rem)] bg-brand/10 pb-8">
      <RankingHero />
      {error ? (
        <p role="alert" className="mx-auto max-w-7xl px-6 py-8">
          {error}
        </p>
      ) : (
        <>
          <RankingFilter
            filters={filters}
            categories={categories}
            weeks={weeks}
            onFiltersChange={changeFilters}
            onReset={resetFilters}
          />
          <RankingTable
            rows={paginatedRankings}
            categoryName={
              categories.find((category) => category.id === filters.categoryId)
                ?.name
            }
            gender={filters.gender}
            week={weeks.find((week) => week.id === filters.rankingWeekId)}
            isLoading={isLoading}
            isValidating={isValidating}
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            pageSize={pageSize}
            onPageChange={changePage}
          />
        </>
      )}
    </div>
  );
};

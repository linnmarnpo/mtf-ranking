import { useMemo, useState } from 'react';
import useSWR from 'swr';
import { addWeeklyPointDifferences, filterRankings, getDefaultFilters } from '../utils/rankingFilters';
import {
  getPlayers,
  getPlayerRankings,
  getRankingCategories,
  getRankingWeeks,
} from '../services/rankingApi';
import type {
  Player,
  PlayerRanking,
  RankingCategory,
  RankingFilters,
  RankingWeek,
} from '../types/ranking';

const PAGE_SIZE = 10;

const EMPTY_ARRAY_PLAYERS: Player[] = [];
const EMPTY_ARRAY_RANKINGS: PlayerRanking[] = [];
const EMPTY_ARRAY_CATEGORIES: RankingCategory[] = [];
const EMPTY_ARRAY_WEEKS: RankingWeek[] = [];

export const useRankings = () => {
  const [filterState, setFilterState] = useState<RankingFilters | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const playersQuery = useSWR<Player[]>('players', () => getPlayers());
  const rankingsQuery = useSWR<PlayerRanking[]>('player-rankings', () =>
    getPlayerRankings()
  );
  const categoriesQuery = useSWR<RankingCategory[]>('ranking-categories', () =>
    getRankingCategories()
  );
  const weeksQuery = useSWR<RankingWeek[]>('ranking-weeks', () =>
    getRankingWeeks()
  );

  const players = playersQuery.data ?? EMPTY_ARRAY_PLAYERS;
  const rankings = rankingsQuery.data ?? EMPTY_ARRAY_RANKINGS;
  const categories = categoriesQuery.data ?? EMPTY_ARRAY_CATEGORIES;

  const weeks = useMemo(() => {
    const rawWeeks = weeksQuery.data ?? EMPTY_ARRAY_WEEKS;
    return rawWeeks
      .filter((week) => week.status === 'published')
      .sort((a, b) => b.week_date.localeCompare(a.week_date));
  }, [weeksQuery.data]);

  const defaultFilters = useMemo(
    () => getDefaultFilters(categories, weeks),
    [categories, weeks]
  );

  const filters = filterState ?? defaultFilters;

  const isLoading =
    playersQuery.isLoading ||
    rankingsQuery.isLoading ||
    categoriesQuery.isLoading ||
    weeksQuery.isLoading;

  const isValidating =
    playersQuery.isValidating ||
    rankingsQuery.isValidating ||
    categoriesQuery.isValidating ||
    weeksQuery.isValidating;

  const firstError =
    playersQuery.error ??
    rankingsQuery.error ??
    categoriesQuery.error ??
    weeksQuery.error;

  const error = firstError
    ? firstError instanceof Error
      ? firstError.message
      : 'Unable to load rankings.'
    : null;

  const filteredRankings = useMemo(
    () => addWeeklyPointDifferences(
      filterRankings(players, rankings, categories, weeks, filters),
      players, rankings, categories, weeks, filters
    ),
    [players, rankings, categories, weeks, filters]
  );

  const totalItems = filteredRankings.length;
  const totalPages = Math.ceil(totalItems / PAGE_SIZE);
  const page = Math.min(currentPage, Math.max(1, totalPages));
  const paginatedRankings = filteredRankings.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const changeFilters = (next: RankingFilters) => {
    setFilterState(next);
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setFilterState(null);
    setCurrentPage(1);
  };

  const changePage = (next: number) =>
    setCurrentPage(Math.max(1, Math.min(next, totalPages)));

  return {
    categories,
    weeks,
    filters,
    changeFilters,
    resetFilters,
    isLoading,
    isValidating,
    error,
    paginatedRankings,
    currentPage: page,
    totalPages,
    totalItems,
    pageSize: PAGE_SIZE,
    changePage,
  };
};

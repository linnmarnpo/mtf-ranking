import type {
  Player,
  PlayerRanking,
  RankingCategory,
  RankingFilters,
  RankingRow,
  RankingWeek,
  WeeklyRankingRow,
} from '../types/ranking';

export function getDefaultFilters(
  categories: RankingCategory[],
  weeks: RankingWeek[]
): RankingFilters {
  return {
    gender: 'Male',
    categoryId:
      (categories.find((category) => category.name === 'U16') ?? categories[0])
        ?.id ?? null,
    rankingWeekId: weeks[0]?.id ?? null,
    search: '',
  };
}

export function addWeeklyPointDifferences(
  rows: RankingRow[],
  players: Player[],
  rankings: PlayerRanking[],
  categories: RankingCategory[],
  weeks: RankingWeek[],
  filters: RankingFilters
): WeeklyRankingRow[] {
  const selectedWeek = weeks.find((week) => week.id === filters.rankingWeekId);
  const previousWeek = selectedWeek && weeks
    .filter((week) => week.status === 'published' && week.week_date < selectedWeek.week_date)
    .sort((a, b) => b.week_date.localeCompare(a.week_date))[0];
  const previousRows = previousWeek
    ? filterRankings(players, rankings, categories, weeks, {
        ...filters, rankingWeekId: previousWeek.id, search: '',
      })
    : [];
  const previousPoints = new Map(previousRows.map((row) => [row.player_id, row.total_points]));

  return rows.map((row) => {
    const previous = previousPoints.get(row.player_id);
    return { ...row, pointDifference: previous === undefined ? null : row.total_points - previous };
  });
}

function ageOnDate(birthDate: string, referenceDate: string): number | null {
  const birth = new Date(`${birthDate.slice(0, 10)}T00:00:00Z`);
  const reference = new Date(`${referenceDate.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(birth.getTime()) || Number.isNaN(reference.getTime()) || birth > reference) {
    return null;
  }
  let age = reference.getUTCFullYear() - birth.getUTCFullYear();
  const monthDifference = reference.getUTCMonth() - birth.getUTCMonth();
  if (monthDifference < 0 || (monthDifference === 0 && reference.getUTCDate() < birth.getUTCDate())) {
    age--;
  }
  return age;
}

export function filterRankings(
  players: Player[],
  rankings: PlayerRanking[],
  categories: RankingCategory[],
  weeks: RankingWeek[],
  filters: RankingFilters
): RankingRow[] {
  const playersById = new Map(players.map((player) => [player.id, player]));
  const search = filters.search.trim().toLowerCase();
  const category = categories.find((item) => item.id === filters.categoryId);
  const week = weeks.find((item) => item.id === filters.rankingWeekId);
  if (!category || !week) return [];
  const rowsByPlayer = new Map<number, RankingRow>();

  for (const ranking of rankings) {
    if (ranking.ranking_week_id !== week.id) continue;
    const player = playersById.get(ranking.player_id);
    if (!player || player.gender !== filters.gender) continue;
    const age = ageOnDate(player.date_of_birth, week.week_date);
    if (age === null || age < category.min_age || age >= category.max_age) continue;

    // Prefer the selected division's points when a player has multiple entries.
    // Otherwise use the highest-scoring entry for that player in this week.
    const existing = rowsByPlayer.get(player.id);
    const isSelected = ranking.category_id === category.id;
    const existingIsSelected = existing?.category_id === category.id;
    if (!existing ||
        (isSelected && !existingIsSelected) ||
        (isSelected === existingIsSelected &&
          (ranking.total_points > existing.total_points ||
            (ranking.total_points === existing.total_points && ranking.id < existing.id)))) {
      rowsByPlayer.set(player.id, { ...ranking, player });
    }
  }

  const rows = [...rowsByPlayer.values()];
  rows.sort((a, b) => b.total_points - a.total_points || a.player_id - b.player_id);

  // Equal points share a rank. Calculate ranks before applying name search.
  let rank = 0;
  return rows
    .map((row, index) => {
      if (index === 0 || row.total_points !== rows[index - 1].total_points) {
        rank = index + 1;
      }
      return { ...row, rank_position: rank };
    })
    .filter((row) => row.player.full_name.toLowerCase().includes(search));
}

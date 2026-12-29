import type { Player, PlayerRanking, PlayerTournamentDetail, RankingCategory, RankingWeek } from '../types/ranking';
import { filterRankings } from './rankingFilters.ts';

export function getProfileStats(results: PlayerTournamentDetail[]) {
  const tournaments = new Set(results.map((result) => result.tournament_id));
  const titles = new Set(results.filter((result) => result.final_position === 1).map((result) => result.tournament_id));
  const finals = new Set(results.filter((result) => result.final_position === 1 || result.final_position === 2).map((result) => result.tournament_id));
  return {
    tournaments: tournaments.size,
    titles: titles.size,
    finals: finals.size,
    points: results.reduce((sum, result) => sum + result.points_earned, 0),
  };
}

export function getLatestProfileRanks(
  player: Player,
  players: Player[],
  rankings: PlayerRanking[],
  categories: RankingCategory[],
  weeks: RankingWeek[],
) {
  const latestWeek = weeks
    .filter((week) => week.status === 'published')
    .sort((a, b) => b.week_date.localeCompare(a.week_date))[0];
  if (!latestWeek) return [];
  return categories.flatMap((category) => {
    const row = filterRankings(players, rankings, categories, [latestWeek], {
      gender: player.gender,
      categoryId: category.id,
      rankingWeekId: latestWeek.id,
      search: '',
    }).find((entry) => entry.player_id === player.id);
    return row ? [{ category, rank: row.rank_position, points: row.total_points }] : [];
  });
}

export function formatProfileDate(date: string) {
  const parsed = new Date(`${date.slice(0, 10)}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) ? date : new Intl.DateTimeFormat('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  }).format(parsed);
}

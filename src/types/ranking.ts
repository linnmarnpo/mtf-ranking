export interface Player {
  id: number;
  full_name: string;
  date_of_birth: string;
  gender: "Male" | "Female";
  location?: string;
  country?: string;
  photo_url?: string;
}

export interface RankingCategory {
  id: number;
  name: string;
  min_age: number;
  max_age: number;
}

export interface RankingFilters {
    gender: "Male" | "Female";
    categoryId: number | null;
    rankingWeekId: number | null;
    search: string;
}

export interface RankingWeek {
  id: number;
  week_date: string;
  status: "published" | "draft";
  published_at: string | null;
}

export interface PlayerRanking {
  id: number;
  player_id: number;
  category_id: number;
  ranking_week_id: number;
  total_points: number;
  rank_position: number;
  created_at: string;
}
export interface RankingRow extends PlayerRanking {
  player: Player;
}

export interface WeeklyRankingRow extends RankingRow {
  pointDifference: number | null;
}

export interface Tournament {
  id: number;
  name: string;
  start_date: string;
  end_date: string;
}

export interface TournamentResult {
  id: number;
  tournament_id: number;
  player_id: number;
  category_id: number;
  final_position: number;
  points_earned: number;
}

export interface PlayerTournamentDetail extends TournamentResult {
  tournament: Tournament;
}

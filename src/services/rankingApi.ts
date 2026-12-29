import type {
    Player,
    RankingCategory,
    RankingWeek,
    PlayerRanking,
    PlayerTournamentDetail,
    Tournament,
    TournamentResult,
} from "../types/ranking";

const BASE_URL = "/data";

async function fetchJSON<T>(filename: string): Promise<T> {
    const response = await fetch(`${BASE_URL}/${filename}`);

    if (!response.ok) {
        throw new Error(`Failed to fetch ${filename}`);
    }

    return response.json();
}

// Fetch players
export const getPlayers = async (): Promise<Player[]> => {
    return fetchJSON<Player[]>("players.json");
};

// Fetch ranking categories
export const getRankingCategories = async (): Promise<RankingCategory[]> => {
    return fetchJSON<RankingCategory[]>("ranking_categories.json");
};

// Fetch ranking weeks
export const getRankingWeeks = async (): Promise<RankingWeek[]> => {
    return fetchJSON<RankingWeek[]>("ranking_weeks.json");
};

// Fetch player rankings
export const getPlayerRankings = async (): Promise<PlayerRanking[]> => {
    return fetchJSON<PlayerRanking[]>("player_rankings.json");
};

// The local JSON files have no per-player endpoint. Join them on demand.
export async function getPlayerTournamentDetails(playerId: number): Promise<PlayerTournamentDetail[]> {
    const [results, tournaments] = await Promise.all([
        fetchJSON<TournamentResult[]>("tournament_results.json"),
        fetchJSON<Tournament[]>("tournaments.json"),
    ]);
    const tournamentsById = new Map(tournaments.map((tournament) => [tournament.id, tournament]));
    const details: PlayerTournamentDetail[] = [];
    for (const result of results) {
        if (result.player_id !== playerId) continue;
        const tournament = tournamentsById.get(result.tournament_id);
        if (tournament) details.push({ ...result, tournament });
    }
    return details.sort((a, b) => b.tournament.end_date.localeCompare(a.tournament.end_date));
}

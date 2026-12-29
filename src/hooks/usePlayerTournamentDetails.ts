import useSWR from 'swr';
import { getPlayerTournamentDetails } from '../services/rankingApi';
import type { PlayerTournamentDetail } from '../types/ranking';

export const usePlayerTournamentDetails = (playerId: number | null) =>
  useSWR<PlayerTournamentDetail[]>(
    playerId === null ? null : ['player-tournament-details', playerId],
    ([, id]: [string, number]) => getPlayerTournamentDetails(id)
  );

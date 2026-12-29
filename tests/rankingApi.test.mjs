import test from 'node:test';
import assert from 'node:assert/strict';
import { getPlayerTournamentDetails } from '../src/services/rankingApi.ts';

test('loads and joins only the requested player history', async (context) => {
  const calls = [];
  context.mock.method(globalThis, 'fetch', async (url) => {
    calls.push(url);
    const fixtures = {
      '/data/tournament_results.json': [
        { id: 1, player_id: 1, tournament_id: 1, category_id: 1, points_earned: 100, final_position: 1 },
        { id: 2, player_id: 2, tournament_id: 1, category_id: 1, points_earned: 75, final_position: 2 },
        { id: 3, player_id: 1, tournament_id: 2, category_id: 1, points_earned: 75, final_position: 2 },
      ],
      '/data/tournaments.json': [
        { id: 1, name: 'First', start_date: '2026-01-01', end_date: '2026-01-05' },
        { id: 2, name: 'Second', start_date: '2026-01-10', end_date: '2026-01-15' },
      ],
    };
    return new Response(JSON.stringify(fixtures[url]));
  });
  const details = await getPlayerTournamentDetails(1);
  assert.deepEqual(calls.sort(), ['/data/tournament_results.json', '/data/tournaments.json'].sort());
  assert.deepEqual(details.map(row => row.tournament.name), ['Second', 'First']);
  assert.ok(details.every(row => row.player_id === 1));
});

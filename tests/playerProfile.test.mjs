import test from 'node:test';
import assert from 'node:assert/strict';
import { formatProfileDate, getLatestProfileRanks, getProfileStats } from '../src/utils/playerProfile.ts';

test('profile stats count unique tournaments and sum recorded points', () => {
  const stats = getProfileStats([
    { tournament_id: 1, final_position: 1, points_earned: 100 },
    { tournament_id: 1, final_position: 2, points_earned: 75 },
    { tournament_id: 2, final_position: 2, points_earned: 75 },
    { tournament_id: 3, final_position: 4, points_earned: 25 },
  ]);
  assert.deepEqual(stats, { tournaments: 3, titles: 1, finals: 2, points: 275 });
  assert.deepEqual(getProfileStats([]), { tournaments: 0, titles: 0, finals: 0, points: 0 });
});

test('profile ranks use the latest published week and shared ranking rules', () => {
  const player = { id: 1, full_name: 'Player One', date_of_birth: '2012-01-01', gender: 'Male' };
  const other = { id: 2, full_name: 'Player Two', date_of_birth: '2012-01-01', gender: 'Male' };
  const categories = [{ id: 1, name: 'U16', min_age: 0, max_age: 16 }];
  const weeks = [
    { id: 1, week_date: '2026-01-01', status: 'published' },
    { id: 2, week_date: '2026-02-01', status: 'published' },
    { id: 3, week_date: '2026-03-01', status: 'draft' },
  ];
  const rankings = [
    { id: 1, player_id: 1, category_id: 1, ranking_week_id: 2, total_points: 50 },
    { id: 2, player_id: 2, category_id: 1, ranking_week_id: 2, total_points: 100 },
    { id: 3, player_id: 1, category_id: 1, ranking_week_id: 3, total_points: 200 },
  ];
  assert.deepEqual(getLatestProfileRanks(player, [player, other], rankings, categories, weeks),
    [{ category: categories[0], rank: 2, points: 50 }]);
  assert.deepEqual(getLatestProfileRanks(player, [player], rankings, categories, []), []);
  assert.equal(formatProfileDate('2026-01-05'), '5 Jan 2026');
  assert.equal(formatProfileDate('invalid'), 'invalid');
});

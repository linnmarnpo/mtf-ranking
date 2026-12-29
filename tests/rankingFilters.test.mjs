import test from 'node:test';
import assert from 'node:assert/strict';
import { filterRankings, getDefaultFilters } from '../src/utils/rankingFilters.ts';

const categories = [
  { id: 1, name: 'U18', min_age: 0, max_age: 18 },
  { id: 2, name: 'U16', min_age: 0, max_age: 16 },
];
const weeks = [{ id: 3, week_date: '2026-01-26', status: 'published', published_at: null }];
const players = [
  { id: 1, full_name: 'Aung Kyaw', date_of_birth: '2009-05-12', gender: 'Male' },
  { id: 2, full_name: 'Mg Mg', date_of_birth: '2010-08-20', gender: 'Male' },
  { id: 3, full_name: 'Ko Ko', date_of_birth: '2008-01-25', gender: 'Male' },
  { id: 4, full_name: 'Su Su', date_of_birth: '2009-03-15', gender: 'Female' },
];
const ranking = (id, player_id, total_points, category_id = 1, ranking_week_id = 3) => ({
  id, player_id, total_points, category_id, ranking_week_id, rank_position: 99, created_at: '',
});
const filters = { gender: 'Male', categoryId: 1, rankingWeekId: 3, search: '' };

test('uses the selected week date for exclusive upper age limits', () => {
  const rows = filterRankings(players, [ranking(1, 1, 100), ranking(2, 2, 75), ranking(3, 3, 200)], categories, weeks, filters);
  assert.deepEqual(rows.map(row => row.player_id), [1, 2]);
  const u16 = filterRankings(players, [ranking(1, 1, 100), ranking(2, 2, 75)], categories, weeks, { ...filters, categoryId: 2 });
  assert.deepEqual(u16.map(row => row.player_id), [2]);
});

test('sorts points, shares ties, and preserves rank when searching', () => {
  const rankings = [ranking(1, 1, 100), ranking(2, 2, 125), ranking(3, 4, 500)];
  const rows = filterRankings(players, rankings, categories, weeks, filters);
  assert.deepEqual(rows.map(row => [row.player_id, row.rank_position]), [[2, 1], [1, 2]]);
  const searched = filterRankings(players, rankings, categories, weeks, { ...filters, search: '  aung ' });
  assert.equal(searched[0].rank_position, 2);
  const tied = filterRankings(players, [ranking(1, 1, 100), ranking(2, 2, 100)], categories, weeks, filters);
  assert.deepEqual(tied.map(row => row.rank_position), [1, 1]);
});

test('prefers selected category for duplicate players and ignores other weeks', () => {
  const rows = filterRankings(players, [
    ranking(1, 1, 100), ranking(2, 1, 500, 2), ranking(3, 2, 300, 1, 9),
  ], categories, weeks, filters);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].total_points, 100);
  assert.deepEqual(filterRankings(players, [], categories, weeks, { ...filters, rankingWeekId: null }), []);
});

test('defaults select U16 and the first supplied week', () => {
  assert.deepEqual(getDefaultFilters(categories, weeks), { gender: 'Male', categoryId: 2, rankingWeekId: 3, search: '' });
});

import { useMemo, useState } from 'react';
import { ArrowLeft, CalendarDays, MapPin, Trophy, UserRound } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import useSWR from 'swr';
import { usePlayerTournamentDetails } from '../hooks/usePlayerTournamentDetails';
import { getPlayers, getPlayerRankings, getRankingCategories, getRankingWeeks } from '../services/rankingApi';
import type { Player, PlayerRanking, RankingCategory, RankingWeek } from '../types/ranking';
import { formatProfileDate, getLatestProfileRanks, getProfileStats } from '../utils/playerProfile';
import profileBackground from '../assets/b1 2k-63i3ArA1.avif';

export const PlayerProfile = () => {
  const { playerId } = useParams();
  const id = playerId && /^\d+$/.test(playerId) ? Number(playerId) : null;
  const players = useSWR<Player[]>('players', getPlayers);
  const rankings = useSWR<PlayerRanking[]>('player-rankings', getPlayerRankings);
  const categories = useSWR<RankingCategory[]>('ranking-categories', getRankingCategories);
  const weeks = useSWR<RankingWeek[]>('ranking-weeks', getRankingWeeks);
  const player = players.data?.find((entry) => entry.id === id);
  const history = usePlayerTournamentDetails(player?.id ?? null);
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const ranks = useMemo(() => player && players.data && rankings.data && categories.data && weeks.data
    ? getLatestProfileRanks(player, players.data, rankings.data, categories.data, weeks.data)
    : [], [player, players.data, rankings.data, categories.data, weeks.data]);
  const results = useMemo(() => (history.data ?? []).filter((result) =>
    categoryId === null || result.category_id === categoryId), [history.data, categoryId]);
  const stats = getProfileStats(results);
  const titleResults = results.filter((result) => result.final_position === 1).length;
  const runnerUpResults = results.filter((result) => result.final_position === 2).length;
  const finishBreakdown = [
    { label: 'Titles', count: titleResults, color: 'bg-brand-dark' },
    { label: 'Runner-up', count: runnerUpResults, color: 'bg-brand' },
    { label: 'Other finishes', count: results.length - titleResults - runnerUpResults, color: 'bg-slate-300' },
  ];
  const categoryList = categories.data ?? [];
  const error = players.error ?? rankings.error ?? categories.error ?? weeks.error;

  if (error) return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <Link to="/rankings" className="text-brand-dark underline">Back to rankings</Link>
      <p role="alert" className="mt-4">Could not load the player profile.</p>
      <button type="button" className="mt-3 cursor-pointer font-semibold text-brand-dark underline"
        onClick={() => { void players.mutate(); void rankings.mutate(); void categories.mutate(); void weeks.mutate(); }}>Try again</button>
    </div>
  );
  if (players.isLoading) return <p role="status" className="mx-auto max-w-7xl px-6 py-10">Loading player profile…</p>;
  if (!player) return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <h1 className="text-2xl font-bold text-ink">Player not found</h1>
      <Link to="/rankings" className="mt-4 inline-flex items-center gap-2 text-brand-dark underline"><ArrowLeft size={16} /> Back to rankings</Link>
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-4.375rem)] bg-brand/10 pb-12">
      <section className="relative overflow-hidden bg-[#163344] text-white">
        <div aria-hidden="true" className="absolute inset-0 bg-cover bg-right bg-no-repeat opacity-85"
          style={{ backgroundImage: `url(${profileBackground})` }} />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-[#163344] via-[#163344]/90 to-[#163344]/40" />
        <div className="relative mx-auto max-w-7xl px-6 py-7 sm:py-9">
          <Link to="/rankings" className="inline-flex items-center gap-2 text-sm font-medium text-white/85 hover:text-white hover:underline">
            <ArrowLeft size={16} /> Player rankings
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-5">
            <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-white/60 bg-white/15 sm:size-24">
              {player.photo_url ? (
                <img src={player.photo_url} alt="" className="size-full object-cover" />
              ) : <UserRound size={42} strokeWidth={1.5} aria-hidden="true" />}
            </div>
            <div className="min-w-0">
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{player.full_name}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/85">
                <span className="inline-flex items-center gap-1.5"><CalendarDays size={15} /> Born {player.date_of_birth.slice(0, 4)}</span>
                {(player.location || player.country) && <span className="inline-flex items-center gap-1.5"><MapPin size={15} /> {[player.location, player.country].filter(Boolean).join(', ')}</span>}
                <span>{player.gender}</span>
              </div>
              {ranks.length > 0 && <div className="mt-3 flex flex-wrap gap-2">
                {ranks.map(({ category, rank, points }) => (
                  <span key={category.id} className="rounded-md border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold">
                    {category.name} #{rank} <span className="font-normal text-white/75">· {points.toLocaleString()} pts</span>
                  </span>
                ))}
              </div>}
            </div>
          </div>
          <div className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {([
              ['Tournaments', stats.tournaments],
              ['Titles', stats.titles],
              ['Finals', stats.finals],
              ['Points earned', stats.points],
            ] as const).map(([label, value]) => (
              <div key={label} className="rounded-xl border border-white/20 bg-white/10 px-3 py-4 text-center">
                <div className={label === 'Titles' ? 'text-2xl font-bold text-amber-300' : 'text-2xl font-bold'}>
                  {history.isLoading || history.error ? '—' : value.toLocaleString()}
                </div>
                <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-white/80">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-6 pt-7">
        <div aria-label="Filter by category" className="mb-5 flex flex-wrap gap-2">
          {[{ id: null, name: 'Overall' }, ...categoryList].map((category) => (
            <button key={category.id ?? 'overall'} type="button" aria-pressed={categoryId === category.id}
              onClick={() => setCategoryId(category.id)}
              className={`cursor-pointer rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${categoryId === category.id
                ? 'border-brand-dark bg-brand-dark text-white'
                : 'border-slate-200 bg-white text-brand-dark hover:bg-brand/10'}`}>
              {category.name}
            </button>
          ))}
        </div>
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <h2 className="border-b border-slate-200 bg-brand/15 px-5 py-4 text-lg font-bold text-ink">Career summary</h2>
          <div className="px-5 py-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-ink">Tournament finishes</p>
              <p className="text-xs text-ink/65">{history.isLoading || history.error ? '—' : results.length.toLocaleString()} recorded results</p>
            </div>
            <div aria-hidden="true" className="flex h-3 overflow-hidden rounded-full bg-slate-100">
              {!history.isLoading && !history.error && finishBreakdown.map(({ label, count, color }) => (
                <div key={label} className={color} style={{ width: `${results.length ? count / results.length * 100 : 0}%` }} />
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {finishBreakdown.map(({ label, count, color }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-ink/70">
                  <span className={`size-2.5 rounded-full ${color}`} aria-hidden="true" />
                  {label} <span className="font-bold text-ink">{history.isLoading || history.error ? '—' : count.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="border-t border-slate-100 px-5 py-3 text-xs text-ink/60">Based on recorded tournament results.</p>
        </section>
        <section className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <h2 className="flex items-center gap-2 border-b border-slate-200 bg-brand/15 px-5 py-4 text-lg font-bold text-ink">
            <Trophy size={19} className="text-brand-dark" /> Tournament history
          </h2>
          {history.isLoading ? <p role="status" className="px-5 py-6 text-sm text-ink/60">Loading tournament history…</p>
            : history.error ? <div role="alert" className="px-5 py-6 text-sm">Could not load tournament history. <button type="button" onClick={() => void history.mutate()} className="cursor-pointer font-semibold text-brand-dark underline">Try again</button></div>
            : results.length === 0 ? <p className="px-5 py-6 text-sm text-ink/60">No tournament results found for this category.</p>
            : <ul className="divide-y divide-slate-100">
              {results.map((result) => (
                <li key={result.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                  <div>
                    <h3 className="font-semibold text-ink">{result.tournament.name}</h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink/65">
                      <span className="inline-flex items-center gap-1"><CalendarDays size={13} /> {formatProfileDate(result.tournament.start_date)}</span>
                      <span className="rounded-md bg-brand/10 px-2 py-0.5 font-semibold text-brand-dark">{categoryList.find((category) => category.id === result.category_id)?.name ?? 'Category unavailable'}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="rounded-md bg-brand/10 px-2 py-1 font-semibold text-brand-dark">#{result.final_position} finish</span>
                    <span className="font-bold text-ink">{result.points_earned.toLocaleString()} pts</span>
                  </div>
                </li>
              ))}
            </ul>}
        </section>
      </div>
    </div>
  );
};

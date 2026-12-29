import { usePlayerTournamentDetails } from '../../hooks/usePlayerTournamentDetails';
import type { Player } from '../../types/ranking';

interface PlayerRankingDetailsProps {
  player: Player;
}

function weekOf(date: string): string {
  const day = new Date(`${date.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(day.getTime())) return date;
  day.setUTCDate(day.getUTCDate() - ((day.getUTCDay() + 6) % 7));
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  }).format(day);
}

function DetailsSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading tournament history…</span>
      <div aria-hidden="true" className="animate-pulse motion-reduce:animate-none">
        <div className="mb-4 flex flex-wrap gap-2">
          {[20, 28, 28].map((width, index) => (
            <div key={index} className="rounded-lg border border-slate-200 bg-white px-3 py-2.5">
              <div className="h-3 rounded bg-slate-200" style={{ width: `${width * 4}px` }} />
            </div>
          ))}
        </div>
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
          <div className="flex gap-4 bg-[#1a4c63] px-3 py-3">
            <div className="h-3 w-24 rounded bg-white/25" />
            <div className="ml-auto h-3 w-16 rounded bg-white/25" />
          </div>
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="flex items-center gap-4 border-t border-slate-100 px-3 py-4">
              <div className="h-3 w-2/5 rounded bg-slate-200" />
              <div className="ml-auto h-3 w-16 rounded bg-slate-200" />
              <div className="h-3 w-10 rounded bg-slate-200" />
              <div className="h-3 w-10 rounded bg-slate-200" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const PlayerRankingDetails = ({ player }: PlayerRankingDetailsProps) => {
  const { data, error, isLoading, mutate } = usePlayerTournamentDetails(player.id);
  const tournamentCount = new Set(data?.map((result) => result.tournament_id)).size;
  const totalPoints = data?.reduce((sum, result) => sum + result.points_earned, 0) ?? 0;

  return (
    <section id={`player-details-${player.id}`} aria-label={`Tournament history for ${player.full_name}`}
      className="border-y border-slate-200 bg-brand/10 px-4 py-4 sm:px-6">
      {isLoading ? (
        <DetailsSkeleton />
      ) : error ? (
        <div role="alert" className="flex items-center gap-3 text-sm text-slate-700">
          <span>Could not load tournament history.</span>
          <button type="button" onClick={() => void mutate()} className="cursor-pointer font-semibold text-brand-dark underline">
            Try again
          </button>
        </div>
      ) : data ? (
        <>
          <div className="mb-4 flex flex-wrap gap-2">
            {[
              ['Born', player.date_of_birth.slice(0, 4)],
              ['Tournaments', tournamentCount.toLocaleString()],
              ['Total points', totalPoints.toLocaleString()],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs">
                <span className="mr-2 font-semibold uppercase text-slate-500">{label}</span>
                <span className="font-bold text-ink">{value}</span>
              </div>
            ))}
          </div>
          {data.length === 0 ? (
            <p className="rounded-lg bg-white px-4 py-6 text-center text-sm text-slate-500">No tournament results found.</p>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="bg-[#1a4c63] text-white">
                  <tr>
                    <th scope="col" className="px-3 py-3">Tournament</th>
                    <th scope="col" className="whitespace-nowrap px-3 py-3">Week of</th>
                    <th scope="col" className="px-3 py-3 text-right">Finish</th>
                    <th scope="col" className="px-3 py-3 text-right">Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.map((result) => (
                    <tr key={result.id} className="hover:bg-brand/5">
                      <td className="px-3 py-3 font-semibold text-ink">{result.tournament.name}</td>
                      <td className="whitespace-nowrap px-3 py-3 text-slate-600">{weekOf(result.tournament.start_date)}</td>
                      <td className="px-3 py-3 text-right text-slate-600">{result.final_position}</td>
                      <td className="px-3 py-3 text-right font-bold text-brand-dark">{result.points_earned}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      ) : null}
    </section>
  );
};

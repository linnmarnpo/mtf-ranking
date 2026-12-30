import { ChevronDown, UserRound } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import type { WeeklyRankingRow } from '../../types/ranking';
import { AnimatedPlayerDetailsRow } from './AnimatedPlayerDetailsRow';

interface RankingPlayerRowProps {
  row: WeeklyRankingRow;
  expanded: boolean;
  onToggle: (playerId: number) => void;
}

export const RankingPlayerRow = ({ row, expanded, onToggle }: RankingPlayerRowProps) => {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <tr className={expanded ? 'bg-brand/5 cursor-pointer' : 'hover:bg-brand/5 cursor-pointer'}
              onClick={() => onToggle(row.player.id)}>
        <td className="py-3 pl-6 pr-2 text-xs">{row.rank_position}</td>
        <td className="px-4 py-3">
          <div className="flex items-center gap-3 text-xs font-semibold text-ink">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand/15 text-brand-dark" aria-hidden="true">
              <UserRound size={20} />
            </span>
            <Link to={`/players/${row.player.id}`}
              className="rounded-sm text-brand-dark hover:underline focus-visible:outline-2 focus-visible:outline-brand-dark">
              {row.player.full_name}
            </Link>
          </div>
        </td>
        <td className="px-4 py-3 text-center text-sm text-ink/60">
          {row.pointDifference ? (
            <span
              className={`rounded-md px-2 py-0.5 text-xs font-semibold tabular-nums ${row.pointDifference > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
              aria-label={`${Math.abs(row.pointDifference)} points ${row.pointDifference > 0 ? 'more' : 'less'} than the previous week`}
            >
              {row.pointDifference > 0 ? '+' : ''}{row.pointDifference.toLocaleString()}
            </span>
          ) : (
            <span className="rounded-md bg-gray-100 px-2 py-0.5 text-xs font-semibold text-gray-600 tabular-nums" aria-label={row.pointDifference === null ? 'No previous week comparison available' : 'No change from the previous week'}>-</span>
          )}
        </td>
        <td className="px-4 py-3 text-right text-sm text-ink/60">
          {row.player.date_of_birth.slice(0, 4)}
        </td>
        <td className="py-3 pl-4 pr-6 text-right text-sm font-bold text-brand-dark">
          <div className="flex items-center justify-end gap-3">
            <span>{row.total_points}</span>
            <button
              type="button"
              aria-label={`${expanded ? 'Hide' : 'View'} details for ${row.player.full_name}`}
              aria-expanded={expanded}
              aria-controls={expanded ? `player-details-${row.player.id}` : undefined}
              onClick={() => onToggle(row.player.id)}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md bg-brand/10 text-brand-dark hover:bg-brand/20 focus-visible:outline-2 focus-visible:outline-brand-dark"
            >
              <motion.span
                className="flex"
                initial={false}
                animate={{ rotate: expanded ? 180 : 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.3, ease: 'easeInOut' }}
              >
                <ChevronDown size={16} aria-hidden="true" />
              </motion.span>
            </button>
          </div>
        </td>
      </tr>
      <AnimatePresence initial={false}>
        {expanded && <AnimatedPlayerDetailsRow key={row.player.id} player={row.player} />}
      </AnimatePresence>
    </>
  );
};

import { motion, useReducedMotion } from 'motion/react';
import type { Player } from '../../types/ranking';
import { PlayerRankingDetails } from './PlayerRankingDetails';

export const AnimatedPlayerDetailsRow = ({ player }: { player: Player }) => {
  const reduceMotion = useReducedMotion();

  return (
    <tr>
      <td colSpan={5}>
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <PlayerRankingDetails player={player} />
        </motion.div>
      </td>
    </tr>
  );
};

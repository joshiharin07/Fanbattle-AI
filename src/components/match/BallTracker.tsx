'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { cn, getBallResultColor } from '@/lib/utils';
import type { BallEvent } from '@/types';

interface BallTrackerProps {
  balls: BallEvent[];
  currentOver: number;
  currentBall: number;
}

const RESULT_LABEL: Record<string, string> = {
  '0': '·', '1': '1', '2': '2', '3': '3', '4': '4', '6': '6',
  'W': 'W', 'WD': 'Wd', 'NB': 'Nb',
};

export function BallTracker({ balls, currentOver, currentBall }: BallTrackerProps) {
  const overBalls = balls.filter((b) => b.over === currentOver);
  const latestBall = overBalls[overBalls.length - 1];

  return (
    <div
      className="rounded-2xl border p-5"
      style={{
        background: 'rgba(17,24,39,0.6)',
        borderColor: 'rgba(255,255,255,0.07)',
        backdropFilter: 'blur(20px)',
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="label-overline">Current Over</p>
          <p className="text-lg font-bold text-white mt-0.5">Over {currentOver}</p>
        </div>
        <span className="font-mono text-xs text-slate-500">{currentBall}/6</span>
      </div>

      {/* Ball dots */}
      <div className="flex items-center gap-2">
        {Array.from({ length: 6 }).map((_, i) => {
          const ball = overBalls.find((b) => b.ball === i + 1);
          if (ball) {
            const colorClass = getBallResultColor(ball.result);
            return (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.04, type: 'spring', stiffness: 500 }}
                className={cn('ball-dot', colorClass)}
              >
                {RESULT_LABEL[ball.result] ?? ball.result}
              </motion.div>
            );
          }
          return (
            <div
              key={i}
              className="ball-dot dot"
              style={{ borderStyle: 'dashed' }}
            >
              {i < currentBall ? '·' : ''}
            </div>
          );
        })}

        {/* Pulsing indicator */}
        {currentBall < 6 && (
          <motion.div
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full ml-1"
            style={{ background: '#3B82F6' }}
          />
        )}
      </div>

      {/* Commentary */}
      <AnimatePresence mode="wait">
        {latestBall && (
          <motion.div
            key={latestBall.ball}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-4 px-3 py-2 rounded-lg"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}
          >
            <p className="text-xs text-slate-400 italic">&ldquo;{latestBall.commentary}&rdquo;</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

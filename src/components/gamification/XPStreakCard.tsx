'use client';

import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';
import { getLevelProgress } from '@/lib/utils';
import { LEVEL_CONFIG } from '@/types';
import type { User } from '@/types';

const LEVEL_COLORS: Record<string, string> = {
  Bronze: '#CD7F32',
  Silver: '#94A3B8',
  Gold: '#F59E0B',
  Platinum: '#22C55E',
  Diamond: '#3B82F6',
};

interface XPStreakCardProps {
  user: User;
}

export function XPStreakCard({ user }: XPStreakCardProps) {
  const level = user.level;
  const progress = getLevelProgress(user.xp);
  const levelConfig = LEVEL_CONFIG[level];
  const levelColor = LEVEL_COLORS[level] || '#3B82F6';
  const accuracy = user.totalPredictions > 0
    ? Math.round((user.correctPredictions / user.totalPredictions) * 100)
    : 0;

  return (
    <div
      className="rounded-2xl border overflow-hidden"
      style={{
        background: 'rgba(17,24,39,0.7)',
        borderColor: 'rgba(255,255,255,0.07)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Top accent */}
      <div className="h-px" style={{ background: `linear-gradient(90deg, transparent, ${levelColor}60, transparent)` }} />

      <div className="p-5">
        {/* Level badge + XP */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="label-overline mb-1">Your Progress</div>
            <div className="flex items-center gap-2">
              <span
                className="text-xs font-bold px-2.5 py-1 rounded-lg"
                style={{ background: levelColor + '18', color: levelColor, border: `1px solid ${levelColor}30` }}
              >
                {level}
              </span>
              <span className="text-xs text-slate-500 font-mono">{user.xp.toLocaleString()} XP</span>
            </div>
          </div>
          {user.streak > 0 && (
            <div
              className="flex items-center gap-1 rounded-xl px-3 py-2"
              style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)' }}
            >
              <span className="text-base">🔥</span>
              <div>
                <p className="text-xs font-bold text-white">{user.streak}</p>
                <p className="text-[9px] text-slate-500">streak</p>
              </div>
            </div>
          )}
        </div>

        {/* XP Progress */}
        <div className="mb-4">
          <div className="flex justify-between text-[10px] text-slate-500 mb-1.5">
            <span>{user.xp.toLocaleString()} XP</span>
            <span>{levelConfig.maxXP === Infinity ? '∞' : levelConfig.maxXP.toLocaleString()} XP</span>
          </div>
          <div className="xp-track">
            <motion.div
              className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${levelColor}, ${levelColor}80)` }}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
          </div>
          <p className="text-[10px] text-slate-600 mt-1">{progress}% to next level</p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Points', value: user.points.toLocaleString(), color: '#3B82F6' },
            { label: 'Accuracy', value: `${accuracy}%`, color: '#22C55E' },
            { label: 'Predictions', value: user.totalPredictions.toString(), color: '#F59E0B' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl p-2.5 text-center"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}
            >
              <p className="text-sm font-bold text-white font-mono">{stat.value}</p>
              <p className="text-[9px] text-slate-500 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* XP boost hint */}
        {user.streak >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 flex items-center gap-2 rounded-xl p-2.5"
            style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.15)' }}
          >
            <Zap className="w-3 h-3 text-amber-400 flex-shrink-0" />
            <p className="text-[10px] text-amber-300">
              {user.streak}x streak active — predictions earn bonus XP!
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

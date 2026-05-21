'use client';

import { motion, AnimatePresence } from 'framer-motion';
import type { Innings, Team } from '@/types';

interface ScoreCardProps {
  team1: Team;
  team2: Team;
  innings1?: Innings;
  innings2?: Innings;
  currentInnings: 1 | 2;
  targetRuns?: number;
  status: string;
}

export function ScoreCard({ team1, team2, innings1, innings2, currentInnings, targetRuns, status }: ScoreCardProps) {
  const isLive = status === 'live';
  const runsNeeded = targetRuns && innings2 ? targetRuns - innings2.runs : 0;
  const ballsLeft = innings2 ? (20 - innings2.overs) * 6 - innings2.balls : 0;
  const chaseProgress = targetRuns && innings2 ? Math.min(100, (innings2.runs / targetRuns) * 100) : 0;

  return (
    <div
      className="relative overflow-hidden rounded-2xl border"
      style={{
        background: 'rgba(17,24,39,0.7)',
        borderColor: 'rgba(255,255,255,0.07)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Top accent line */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.6), transparent)' }}
      />

      {/* Subtle inner glow */}
      <div
        className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-32 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)' }}
      />

      <div className="relative p-5 sm:p-6">
        {/* Match meta */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            {isLive && (
              <div className="live-indicator">
                <span className="live-dot" />
                LIVE
              </div>
            )}
            <span className="label-overline">IPL 2025 · Match 24</span>
          </div>
          {currentInnings === 2 && targetRuns && (
            <span className="text-xs text-slate-400">
              Target <span className="text-white font-semibold">{targetRuns}</span>
            </span>
          )}
        </div>

        {/* Scores */}
        <div className="flex items-center gap-4">
          {/* Team 1 */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-[10px]"
                style={{ background: `${team1.color}22`, border: `1px solid ${team1.color}44` }}
              >
                {team1.shortName.slice(0,2)}
              </div>
              <span className="text-sm font-semibold text-white">{team1.shortName}</span>
            </div>
            {innings1 && (
              <>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={innings1.runs}
                    initial={{ opacity: 0, y: -4, scale: 1.05 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="flex items-baseline gap-0.5"
                  >
                    <span className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                      {innings1.runs}
                    </span>
                    <span className="text-lg text-slate-500 font-semibold">/{innings1.wickets}</span>
                  </motion.div>
                </AnimatePresence>
                <p className="text-xs text-slate-500 mt-0.5 font-mono">
                  {innings1.overs}.{innings1.balls} ov · {innings1.runRate.toFixed(2)} RR
                </p>
              </>
            )}
          </div>

          {/* Center */}
          <div className="flex flex-col items-center gap-1">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-slate-400"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              VS
            </div>
            {isLive && currentInnings === 2 && (
              <span className="text-[10px] font-semibold" style={{ color: '#3B82F6' }}>2nd INN</span>
            )}
          </div>

          {/* Team 2 */}
          <div className="flex-1 text-right">
            <div className="flex items-center gap-2 mb-2 justify-end">
              <span className="text-sm font-semibold text-white">{team2.shortName}</span>
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-[10px]"
                style={{ background: `${team2.color}22`, border: `1px solid ${team2.color}44` }}
              >
                {team2.shortName.slice(0,2)}
              </div>
            </div>
            {innings2 ? (
              <>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={innings2.runs}
                    initial={{ opacity: 0, y: -4, scale: 1.05 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="flex items-baseline gap-0.5 justify-end"
                  >
                    <span
                      className="text-3xl sm:text-4xl font-bold tracking-tight"
                      style={currentInnings === 2 ? { color: '#60A5FA' } : { color: '#f8fafc' }}
                    >
                      {innings2.runs}
                    </span>
                    <span className="text-lg text-slate-500 font-semibold">/{innings2.wickets}</span>
                  </motion.div>
                </AnimatePresence>
                <p className="text-xs text-slate-500 mt-0.5 font-mono">
                  {innings2.overs}.{innings2.balls} ov · {innings2.runRate.toFixed(2)} RR
                </p>
              </>
            ) : (
              <p className="text-sm text-slate-500">Yet to bat</p>
            )}
          </div>
        </div>

        {/* Chase bar */}
        {currentInnings === 2 && innings2 && targetRuns && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 rounded-xl p-4"
            style={{
              background: 'rgba(59,130,246,0.05)',
              border: '1px solid rgba(59,130,246,0.12)',
            }}
          >
            <div className="flex items-center justify-between text-sm mb-3">
              <span className="font-semibold text-white">
                {runsNeeded} needed · {ballsLeft} balls
              </span>
              <span className="font-mono text-xs" style={{ color: '#3B82F6' }}>
                CRR {(innings2.runs / Math.max(innings2.overs + innings2.balls / 6, 0.1)).toFixed(2)}
              </span>
            </div>
            {/* Progress bar */}
            <div className="xp-track">
              <motion.div
                className="xp-fill-blue"
                initial={{ width: 0 }}
                animate={{ width: `${chaseProgress}%` }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              />
            </div>
            <div className="flex justify-between mt-1.5">
              <span className="text-[10px] text-slate-500">{innings2.runs} scored</span>
              <span className="text-[10px] text-slate-500">Target {targetRuns}</span>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

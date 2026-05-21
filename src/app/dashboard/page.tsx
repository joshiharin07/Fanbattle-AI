'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { ScoreCard } from '@/components/match/ScoreCard';
import { BallTracker } from '@/components/match/BallTracker';
import { RunRateChart } from '@/components/match/RunRateChart';
import { PredictionPanel } from '@/components/predictions/PredictionPanel';
import { XPStreakCard } from '@/components/gamification/XPStreakCard';
import { AIInsightsPanel } from '@/components/ai/AIInsightsPanel';
import { useMatchStore } from '@/lib/store/matchStore';
import { useUserStore } from '@/lib/store/userStore';
import { LIVE_MATCH, BALL_HISTORY } from '@/lib/mock-data';
import type { BallEvent } from '@/types';
import { MapPin, Calendar } from 'lucide-react';

const COMMENTARY = [
  'Driven through covers! FOUR!',
  'Dot ball — Bumrah on target.',
  'Edge — just short of slip!',
  'HELICOPTER SHOT! SIX!',
  'Quick single, good running.',
  'Full toss, hammered for SIX!',
  'Attempted yorker — FOUR!',
];

const RESULTS: Array<BallEvent['result']> = ['1', '0', '4', '6', '1', '6', '4', '0', '1', 'W', '2'];

function FadeIn({ children, delay = 0, x = 0 }: { children: React.ReactNode; delay?: number; x?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: x === 0 ? 16 : 0, x }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function DashboardPage() {
  const { currentMatch } = useMatchStore();
  const { user } = useUserStore();
  const [simulatedBalls, setSimulatedBalls] = useState<BallEvent[]>(BALL_HISTORY as BallEvent[]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSimulatedBalls((prev) => {
        const lastBall = prev[prev.length - 1];
        const nextBall = (lastBall?.ball ?? 0) >= 6 ? 1 : (lastBall?.ball ?? 0) + 1;
        const nextOver = (lastBall?.ball ?? 0) >= 6 ? (lastBall?.over ?? 16) + 1 : (lastBall?.over ?? 16);
        if (nextOver > 20) return prev;
        const result = RESULTS[Math.floor(Math.random() * RESULTS.length)];
        return [
          ...prev,
          {
            result,
            over: nextOver,
            ball: nextBall,
            runs: parseInt(result) || 0,
            batsman: 'MS Dhoni',
            bowler: 'Jasprit Bumrah',
            commentary: COMMENTARY[Math.floor(Math.random() * COMMENTARY.length)],
            isWicket: result === 'W',
            isBoundary: result === '4',
            isSix: result === '6',
          },
        ];
      });
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const match = currentMatch || LIVE_MATCH;
  const latestBall = simulatedBalls[simulatedBalls.length - 1];
  const currentOver = latestBall?.over || 16;
  const currentBall = latestBall?.ball || 3;

  return (
    <div className="min-h-screen" style={{ background: '#050816' }}>
      <Navbar />
      <div className="pointer-events-none fixed inset-0 stadium-grid" style={{ opacity: 0.4 }} />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-12">

        {/* Page header */}
        <FadeIn>
          <div className="mb-6 pt-4">
            <div className="flex items-center gap-3 flex-wrap mb-1.5">
              <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {match.team1.shortName} vs {match.team2.shortName}
              </h1>
              <div className="live-indicator">
                <span className="live-dot" />
                LIVE
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {match.venue}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" /> IPL 2025 · Match 24
              </span>
            </div>
          </div>
        </FadeIn>

        {/* Main 3-col layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* Left / Main column */}
          <div className="lg:col-span-2 space-y-4">

            <FadeIn delay={0.05}>
              <ScoreCard
                team1={match.team1}
                team2={match.team2}
                innings1={match.innings1}
                innings2={match.innings2}
                currentInnings={match.currentInnings}
                targetRuns={match.targetRuns}
                status={match.status}
              />
            </FadeIn>

            <FadeIn delay={0.1}>
              <BallTracker
                balls={simulatedBalls}
                currentOver={currentOver}
                currentBall={currentBall}
              />
            </FadeIn>

            {/* Batting + Bowling */}
            <FadeIn delay={0.15}>
              <div className="grid grid-cols-2 gap-4">
                {/* Batting */}
                <div
                  className="rounded-2xl border p-4"
                  style={{ background: 'rgba(17,24,39,0.6)', borderColor: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)' }}
                >
                  <p className="label-overline mb-3">Batting</p>
                  <div className="space-y-3">
                    {match.innings2?.batsmen.filter((b) => !b.isOut).slice(0, 2).map((b) => (
                      <div key={b.name} className="flex items-start justify-between">
                        <div>
                          <p className="text-sm font-semibold text-white flex items-center gap-1">
                            {b.name}
                            {b.isStriker && <span className="text-[10px]" style={{ color: '#3B82F6' }}>*</span>}
                          </p>
                          <p className="text-[10px] text-slate-500">{b.fours}×4 · {b.sixes}×6</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-white font-mono">{b.runs}</p>
                          <p className="text-[10px] text-slate-500 font-mono">({b.balls})</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bowling */}
                <div
                  className="rounded-2xl border p-4"
                  style={{ background: 'rgba(17,24,39,0.6)', borderColor: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)' }}
                >
                  <p className="label-overline mb-3">Bowling</p>
                  <div className="space-y-3">
                    {match.innings2?.bowlers.slice(0, 2).map((b) => (
                      <div key={b.name} className="flex items-start justify-between">
                        <div>
                          <p className="text-sm font-semibold text-white flex items-center gap-1">
                            {b.name}
                            {b.isBowling && <span className="text-[10px]" style={{ color: '#22C55E' }}>●</span>}
                          </p>
                          <p className="text-[10px] text-slate-500">{b.overs} ov</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-white font-mono">{b.wickets}/{b.runs}</p>
                          <p className="text-[10px] font-mono" style={{ color: '#22C55E' }}>{b.economy} eco</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <RunRateChart innings={match.innings2!} targetRuns={match.targetRuns} />
            </FadeIn>

            {/* AI Insights — mobile */}
            <div className="lg:hidden">
              <FadeIn delay={0.25}>
                <AIInsightsPanel matchId={match.id} />
              </FadeIn>
            </div>
          </div>

          {/* Right sidebar */}
          <div className="space-y-4">
            {user && (
              <FadeIn delay={0.1} x={16}>
                <XPStreakCard user={user} />
              </FadeIn>
            )}

            <FadeIn delay={0.15} x={16}>
              <PredictionPanel matchId={match.id} />
            </FadeIn>

            <div className="hidden lg:block">
              <FadeIn delay={0.2} x={16}>
                <AIInsightsPanel matchId={match.id} />
              </FadeIn>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

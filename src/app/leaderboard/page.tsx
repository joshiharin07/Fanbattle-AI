'use client';

import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { LeaderboardTable } from '@/components/leaderboard/LeaderboardTable';
import { XPStreakCard } from '@/components/gamification/XPStreakCard';
import { useUserStore } from '@/lib/store/userStore';
import { Trophy, Users, Target, TrendingUp } from 'lucide-react';

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function LeaderboardPage() {
  const { user } = useUserStore();

  return (
    <div className="min-h-screen" style={{ background: '#050816' }}>
      <Navbar />
      <div className="pointer-events-none fixed inset-0 stadium-grid" style={{ opacity: 0.4 }} />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-12">

        {/* Header */}
        <FadeUp>
          <div className="mb-12">
            <p className="label-overline mb-3">Rankings</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight mb-3">
              Global Leaderboard
            </h1>
            <p className="text-slate-400 text-lg">Compete with cricket fans worldwide. Updated every ball.</p>
          </div>
        </FadeUp>

        {/* Stats */}
        <FadeUp delay={0.08}>
          <div className="grid grid-cols-3 gap-4 mb-10">
            {[
              { icon: Users, label: 'Active Fans', value: '50,234', color: '#3B82F6' },
              { icon: Target, label: 'Predictions Today', value: '12,458', color: '#22C55E' },
              { icon: Trophy, label: 'Total Points Given', value: '2.4M', color: '#F59E0B' },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.07 }}
                className="rounded-2xl border p-4 sm:p-5 text-center"
                style={{ background: 'rgba(17,24,39,0.6)', borderColor: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)' }}
              >
                <s.icon className="w-4 h-4 mx-auto mb-2" style={{ color: s.color }} />
                <p className="text-xl sm:text-2xl font-bold text-white font-mono">{s.value}</p>
                <p className="text-xs text-slate-500 mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </FadeUp>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <FadeUp delay={0.15}>
              <LeaderboardTable />
            </FadeUp>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {user && (
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <XPStreakCard user={user} />
              </motion.div>
            )}

            {/* My stats */}
            {user && (
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 }}
                className="rounded-2xl border p-5"
                style={{ background: 'rgba(17,24,39,0.6)', borderColor: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)' }}
              >
                <p className="label-overline mb-4">Your Stats</p>
                <div className="space-y-3">
                  {[
                    { label: 'Global Rank', value: user.rank ? `#${user.rank}` : '—', color: '#3B82F6' },
                    { label: 'Predictions', value: String(user.totalPredictions), color: undefined },
                    { label: 'Correct', value: String(user.correctPredictions), color: '#22C55E' },
                    {
                      label: 'Accuracy',
                      value: `${user.totalPredictions > 0 ? Math.round((user.correctPredictions / user.totalPredictions) * 100) : 0}%`,
                      color: '#F59E0B',
                    },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between">
                      <span className="text-sm text-slate-500">{row.label}</span>
                      <span
                        className="text-sm font-bold font-mono"
                        style={{ color: row.color || '#f8fafc' }}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* How scoring works */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="rounded-2xl border p-5"
              style={{ background: 'rgba(17,24,39,0.6)', borderColor: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)' }}
            >
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4" style={{ color: '#3B82F6' }} />
                <p className="label-overline">How Scoring Works</p>
              </div>
              <div className="space-y-2 text-xs text-slate-400">
                <p>🎯 Correct prediction → Points + XP</p>
                <p>🔥 3-ball streak → 1.2x multiplier</p>
                <p>⚡ 5-ball streak → 2x multiplier</p>
                <p>💎 7-ball streak → 3x multiplier</p>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}

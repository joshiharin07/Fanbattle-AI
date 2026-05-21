'use client';

import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { PredictionPanel } from '@/components/predictions/PredictionPanel';
import { XPStreakCard } from '@/components/gamification/XPStreakCard';
import { useUserStore } from '@/lib/store/userStore';
import { usePredictionStore } from '@/lib/store/predictionStore';
import { Target, CheckCircle2, XCircle, Clock, Zap } from 'lucide-react';
import { LIVE_MATCH } from '@/lib/mock-data';
import { POINTS_CONFIG } from '@/types';
import { cn } from '@/lib/utils';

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

export default function PredictPage() {
  const { user } = useUserStore();
  const { predictions } = usePredictionStore();

  return (
    <div className="min-h-screen" style={{ background: '#050816' }}>
      <Navbar />
      <div className="pointer-events-none fixed inset-0 stadium-grid" style={{ opacity: 0.4 }} />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-12">

        {/* Header */}
        <FadeUp>
          <div className="mb-12">
            <p className="label-overline mb-3">Live Predictions</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight mb-3">
              Prediction Center
            </h1>
            <p className="text-slate-400 text-lg">Make your calls. Earn points. Climb the leaderboard.</p>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">

            {/* Match context */}
            <FadeUp delay={0.08}>
              <div
                className="relative overflow-hidden rounded-2xl border p-5"
                style={{ background: 'rgba(17,24,39,0.7)', borderColor: 'rgba(59,130,246,0.15)', backdropFilter: 'blur(20px)' }}
              >
                <div className="h-px absolute inset-x-0 top-0" style={{ background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.5), transparent)' }} />
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <div className="live-indicator">
                        <span className="live-dot" />
                        PREDICTING LIVE
                      </div>
                    </div>
                    <h2 className="font-bold text-white text-lg">MI vs CSK — IPL 2025</h2>
                    <p className="text-sm text-slate-500 mt-0.5">Over 16.3 · Wankhede Stadium</p>
                  </div>
                  <div className="text-right">
                    <p className="label-overline mb-1">Target</p>
                    <p className="text-4xl font-bold text-white font-mono">186</p>
                    <p className="text-xs text-slate-500 mt-1">CSK need 44 off 22</p>
                  </div>
                </div>
              </div>
            </FadeUp>

            {/* Prediction panel */}
            <FadeUp delay={0.12}>
              <PredictionPanel matchId={LIVE_MATCH.id} />
            </FadeUp>

            {/* Prediction history */}
            <FadeUp delay={0.18}>
              <div
                className="rounded-2xl border overflow-hidden"
                style={{ background: 'rgba(17,24,39,0.6)', borderColor: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)' }}
              >
                <div
                  className="px-5 py-4 flex items-center justify-between"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
                >
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-slate-500" />
                    <span className="font-semibold text-white text-sm">My Predictions</span>
                  </div>
                  {predictions.length > 0 && (
                    <span
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(59,130,246,0.1)', color: '#60A5FA', border: '1px solid rgba(59,130,246,0.2)' }}
                    >
                      {predictions.length}
                    </span>
                  )}
                </div>

                {predictions.length === 0 ? (
                  <div className="py-14 text-center">
                    <Target className="w-8 h-8 text-slate-700 mx-auto mb-3" />
                    <p className="text-sm text-slate-500">No predictions yet</p>
                    <p className="text-xs text-slate-600 mt-1">Make your first prediction above</p>
                  </div>
                ) : (
                  <div>
                    {predictions.slice(0, 10).map((pred, i) => (
                      <motion.div
                        key={pred.id}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04 }}
                        className="flex items-center gap-3 px-5 py-3"
                        style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}
                      >
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{
                            background: pred.isCorrect === true
                              ? 'rgba(34,197,94,0.12)'
                              : pred.isCorrect === false
                              ? 'rgba(239,68,68,0.12)'
                              : 'rgba(255,255,255,0.04)',
                          }}
                        >
                          {pred.isCorrect === true ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
                          ) : pred.isCorrect === false ? (
                            <XCircle className="w-3.5 h-3.5 text-red-400" />
                          ) : (
                            <Clock className="w-3.5 h-3.5 text-slate-500" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-white capitalize">
                            {POINTS_CONFIG[pred.type]?.label || pred.type}
                          </p>
                          <p className="text-[10px] text-slate-500 capitalize">{pred.prediction}</p>
                        </div>
                        <div className="text-right">
                          {pred.isCorrect !== undefined && (
                            <p className={cn('text-xs font-bold font-mono', pred.isCorrect ? 'text-green-400' : 'text-slate-600')}>
                              {pred.isCorrect ? `+${pred.pointsEarned}` : '0'} pts
                            </p>
                          )}
                          <p className="text-[10px] font-mono" style={{ color: '#F59E0B' }}>+{pred.xpEarned} XP</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </FadeUp>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {user && (
              <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
                <XPStreakCard user={user} />
              </motion.div>
            )}

            {/* Points guide */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="rounded-2xl border p-5"
              style={{ background: 'rgba(17,24,39,0.6)', borderColor: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)' }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-4 h-4" style={{ color: '#3B82F6' }} />
                <p className="label-overline">Points Guide</p>
              </div>
              <div className="space-y-2.5">
                {Object.entries(POINTS_CONFIG).map(([type, config]) => (
                  <div key={type} className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">{config.label}</span>
                    <div className="flex gap-2">
                      <span className="font-bold font-mono" style={{ color: '#3B82F6' }}>+{config.correct}pts</span>
                      <span className="font-mono" style={{ color: '#F59E0B' }}>+{config.xp}XP</span>
                    </div>
                  </div>
                ))}
              </div>
              <div
                className="mt-4 rounded-xl p-3"
                style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.12)' }}
              >
                <p className="text-[10px] text-amber-400 text-center font-semibold">
                  Streak bonuses: 3🔥 = 1.2× · 5🔥 = 2× · 7🔥 = 3×
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}

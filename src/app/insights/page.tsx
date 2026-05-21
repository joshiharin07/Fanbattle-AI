'use client';

import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { AIInsightsPanel } from '@/components/ai/AIInsightsPanel';
import { XPStreakCard } from '@/components/gamification/XPStreakCard';
import { useUserStore } from '@/lib/store/userStore';
import { Brain, Sparkles, TrendingUp, Zap } from 'lucide-react';
import { LIVE_MATCH } from '@/lib/mock-data';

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

const HOW_IT_WORKS = [
  { icon: '📊', label: 'Data Ingestion', desc: 'Ball-by-ball stats, pitch conditions, player form' },
  { icon: '🧠', label: 'Gemini Processing', desc: 'AI pattern recognition and narrative generation' },
  { icon: '⚡', label: 'Live Delivery', desc: 'Fresh insights every 30 seconds during play' },
];

export default function InsightsPage() {
  const { user } = useUserStore();

  return (
    <div className="min-h-screen" style={{ background: '#050816' }}>
      <Navbar />
      <div className="pointer-events-none fixed inset-0 stadium-grid" style={{ opacity: 0.4 }} />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-12">

        {/* Header */}
        <FadeUp>
          <div className="mb-12">
            <p className="label-overline mb-3">Powered by Gemini</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight mb-3">
              AI Cricket Insights
            </h1>
            <p className="text-slate-400 text-lg max-w-xl">
              Real-time AI analysis of match momentum, player performance, and predictive intelligence.
            </p>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">

            <FadeUp delay={0.08}>
              <AIInsightsPanel matchId={LIVE_MATCH.id} />
            </FadeUp>

            {/* How it works */}
            <FadeUp delay={0.16}>
              <div
                className="rounded-2xl border p-6"
                style={{ background: 'rgba(17,24,39,0.6)', borderColor: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)' }}
              >
                <div className="flex items-center gap-2 mb-6">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <p className="label-overline">How It Works</p>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {HOW_IT_WORKS.map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + i * 0.08 }}
                      className="rounded-xl p-4 text-center"
                      style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}
                    >
                      <span className="text-2xl block mb-2">{item.icon}</span>
                      <p className="text-xs font-bold text-white mb-1">{item.label}</p>
                      <p className="text-[10px] text-slate-500 leading-relaxed">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>

                <div
                  className="mt-5 rounded-xl p-4"
                  style={{ background: 'rgba(59,130,246,0.04)', border: '1px solid rgba(59,130,246,0.1)' }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Brain className="w-4 h-4" style={{ color: '#60A5FA' }} />
                    <span className="text-sm font-semibold text-white">About Gemini Integration</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    FanBattle AI uses <span className="text-slate-200 font-medium">Google Gemini 1.5 Flash</span> to analyze
                    live match data and generate fan-friendly insights with confidence scoring. When no API key is configured,
                    rich pre-generated insights are shown automatically.
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {user && (
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <XPStreakCard user={user} />
              </motion.div>
            )}

            {/* Match context */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="rounded-2xl border p-5"
              style={{ background: 'rgba(17,24,39,0.6)', borderColor: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)' }}
            >
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4" style={{ color: '#22C55E' }} />
                <p className="label-overline">Match Context</p>
              </div>
              <div className="space-y-3 text-sm">
                {[
                  { label: 'Match', value: 'MI vs CSK' },
                  { label: 'Format', value: 'IPL 2025 T20' },
                  { label: 'Target', value: '186', accent: '#F59E0B' },
                  { label: 'Required', value: '44 off 22 balls' },
                  { label: 'MI Win %', value: '52%', accent: '#60A5FA' },
                  { label: 'CSK Win %', value: '48%', accent: '#4ADE80' },
                ].map((row) => (
                  <div key={row.label} className="flex justify-between items-center">
                    <span className="text-slate-500 text-xs">{row.label}</span>
                    <span
                      className="font-semibold text-xs font-mono"
                      style={{ color: row.accent || '#f8fafc' }}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Insight types */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-2xl border p-5"
              style={{ background: 'rgba(17,24,39,0.6)', borderColor: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)' }}
            >
              <p className="label-overline mb-4">Insight Types</p>
              <div className="space-y-2">
                {[
                  { icon: TrendingUp, label: 'Momentum', color: '#3B82F6', desc: 'Run rates, pressure analysis' },
                  { icon: Brain, label: 'Player Analysis', color: '#A78BFA', desc: 'Form, matchups, stats' },
                  { icon: Sparkles, label: 'Match Narrative', color: '#F59E0B', desc: 'Story so far, turning points' },
                  { icon: Zap, label: 'Prediction Hint', color: '#22C55E', desc: 'AI-guided predictions' },
                ].map((t) => (
                  <div key={t.label} className="flex items-center gap-2.5">
                    <div
                      className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: t.color + '18' }}
                    >
                      <t.icon className="w-3 h-3" style={{ color: t.color }} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">{t.label}</p>
                      <p className="text-[10px] text-slate-500">{t.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}

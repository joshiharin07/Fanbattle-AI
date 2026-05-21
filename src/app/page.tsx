'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { ArrowRight, Zap, Target, Brain, Trophy, TrendingUp, Shield } from 'lucide-react';
import { MOCK_LEADERBOARD, LIVE_MATCH } from '@/lib/mock-data';
import { formatPoints } from '@/lib/utils';

const FEATURES = [
  {
    icon: Target,
    label: 'Live Predictions',
    title: 'Predict Every Moment',
    desc: 'Next ball, wickets, match winner, top scorer — all in real-time.',
    color: '#3B82F6',
  },
  {
    icon: Brain,
    label: 'AI Insights',
    title: 'Gemini-Powered Analysis',
    desc: 'AI momentum insights, player analysis, match narratives — updated live.',
    color: '#A78BFA',
  },
  {
    icon: Zap,
    label: 'XP & Streaks',
    title: 'Earn & Level Up',
    desc: 'Build streaks for point multipliers. Rise from Bronze to Diamond.',
    color: '#F59E0B',
  },
  {
    icon: Trophy,
    label: 'Leaderboards',
    title: 'Global Competition',
    desc: 'Compete with cricket fans worldwide. Updated every ball.',
    color: '#22C55E',
  },
];

const STATS = [
  { value: '50K+', label: 'Active Fans' },
  { value: '2.4M', label: 'Predictions Made' },
  { value: '4', label: 'Prediction Types' },
  { value: '< 1s', label: 'Live Updates' },
];

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen" style={{ background: '#050816' }}>
      <Navbar />

      {/* Stadium grid */}
      <div className="pointer-events-none fixed inset-0 stadium-grid" style={{ opacity: 0.6 }} />

      {/* ===================== HERO ===================== */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 pt-20 pb-24 max-w-7xl mx-auto">
        {/* Blobs */}
        <div className="blob-blue w-[600px] h-[400px] top-10 left-1/2 -translate-x-1/2" style={{ opacity: 0.5 }} />
        <div className="blob-green w-64 h-64 bottom-24 right-20" style={{ opacity: 0.4 }} />

        <div className="relative z-10 max-w-4xl">
          {/* Overline */}
          <FadeUp>
            <div className="inline-flex items-center gap-2 mb-6 rounded-full border px-3.5 py-1.5"
              style={{ background: 'rgba(17,24,39,0.5)', borderColor: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)' }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
              </span>
              <span className="label-overline">Match Day — MI vs CSK · Over {LIVE_MATCH.innings2?.overs}.{LIVE_MATCH.innings2?.balls}</span>
            </div>
          </FadeUp>

          {/* Heading */}
          <FadeUp delay={0.1}>
            <h1
              className="text-5xl sm:text-7xl lg:text-8xl font-bold leading-[1.02] tracking-[-0.02em] text-white mb-6"
            >
              Cricket Fandom<br />
              <span className="text-shimmer">Reimagined.</span>
            </h1>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
              Predict live IPL moments. Earn XP. Battle global leaderboards.
              Get{' '}
              <span className="text-slate-200 font-medium">AI-powered insights</span>{' '}
              from Gemini — all in real-time.
            </p>
          </FadeUp>

          <FadeUp delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-3">
              <motion.div whileTap={{ scale: 0.97 }}>
                <Link href="/dashboard" className="btn-primary text-base px-7 py-3.5">
                  <Zap className="w-4 h-4" />
                  Watch Live Match
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
              <motion.div whileTap={{ scale: 0.97 }}>
                <Link href="/auth/signup" className="btn-ghost text-base px-7 py-3.5">
                  Start Predicting Free
                </Link>
              </motion.div>
            </div>
          </FadeUp>
        </div>

        {/* Live match card */}
        <FadeUp delay={0.45}>
          <div className="mt-16 max-w-sm">
            <div
              className="rounded-2xl border p-5 relative overflow-hidden"
              style={{ background: 'rgba(17,24,39,0.7)', borderColor: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)' }}
            >
              <div className="h-px absolute inset-x-0 top-0" style={{ background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.5), transparent)' }} />
              <div className="flex items-center gap-2 mb-4">
                <div className="live-indicator">
                  <span className="live-dot" />
                  LIVE
                </div>
                <span className="label-overline">Wankhede Stadium</span>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="label-overline mb-1">Mumbai Indians</p>
                  <p className="text-3xl font-bold text-white tracking-tight font-mono">185<span className="text-slate-500 text-lg">/6</span></p>
                  <p className="text-xs text-slate-500 mt-1 font-mono">20.0 ov</p>
                </div>
                <div className="text-center pb-1">
                  <p className="text-xs text-slate-600 font-mono">vs</p>
                </div>
                <div className="text-right">
                  <p className="label-overline mb-1">Chennai Super Kings</p>
                  <p className="text-3xl font-bold tracking-tight font-mono" style={{ color: '#60A5FA' }}>
                    {LIVE_MATCH.innings2?.runs}<span className="text-slate-500 text-lg">/{LIVE_MATCH.innings2?.wickets}</span>
                  </p>
                  <p className="text-xs text-slate-500 mt-1 font-mono">{LIVE_MATCH.innings2?.overs}.{LIVE_MATCH.innings2?.balls} ov</p>
                </div>
              </div>
              <div className="mt-4 rounded-xl p-3" style={{ background: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.12)' }}>
                <p className="text-xs text-center font-semibold" style={{ color: '#60A5FA' }}>
                  CSK need 44 off 22 balls — Dhoni at the crease
                </p>
              </div>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* ===================== STATS ===================== */}
      <section className="section-divider" />
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {STATS.map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.07}>
              <div className="text-center">
                <p className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-2 font-mono">{s.value}</p>
                <p className="text-sm text-slate-500">{s.label}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ===================== FEATURES ===================== */}
      <section className="section-divider" />
      <section className="max-w-7xl mx-auto px-6 py-24">
        <FadeUp>
          <div className="mb-14">
            <p className="label-overline mb-3">Platform Features</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
              Everything a Cricket Fan<br />
              <span className="text-slate-400">Could Want.</span>
            </h2>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((f, i) => (
            <FadeUp key={f.label} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="animated-border-card p-6 h-full"
              >
                {/* Top accent */}
                <div className="h-0.5 absolute inset-x-0 top-0" style={{ background: f.color }} />
                <div className="flex items-center justify-between mb-5">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: f.color + '15', border: `1px solid ${f.color}25` }}
                  >
                    <f.icon className="w-4.5 h-4.5" style={{ color: f.color }} />
                  </div>
                  <span className="label-overline">{f.label}</span>
                </div>
                <h3 className="font-bold text-white text-base mb-2">{f.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ===================== LEADERBOARD PREVIEW ===================== */}
      <section className="section-divider" />
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <FadeUp>
            <div>
              <p className="label-overline mb-3">Global Rankings</p>
              <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight mb-5">
                Top Fans<br />
                <span className="text-slate-400">This Week</span>
              </h2>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Compete with cricket fans worldwide. Every correct prediction earns you XP and points toward a global rank.
              </p>
              <Link href="/leaderboard" className="btn-ghost inline-flex items-center gap-2">
                View Full Leaderboard <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeUp>

          <FadeUp delay={0.15}>
            <div
              className="rounded-2xl border overflow-hidden"
              style={{ background: 'rgba(17,24,39,0.6)', borderColor: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)' }}
            >
              {MOCK_LEADERBOARD.slice(0, 6).map((entry, i) => (
                <motion.div
                  key={entry.userId}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="lb-row"
                >
                  <span className="text-sm w-5 text-center text-slate-600 font-mono">
                    {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}
                  </span>
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.2)' }}
                  >
                    {entry.displayName[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white font-medium">{entry.displayName}</p>
                    <p className="text-[10px] text-slate-500">{entry.accuracy}% accuracy</p>
                  </div>
                  <p className="text-sm font-bold font-mono" style={{ color: '#3B82F6' }}>
                    {formatPoints(entry.points)}
                  </p>
                </motion.div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ===================== CTA ===================== */}
      <section className="section-divider" />
      <section className="max-w-7xl mx-auto px-6 py-24">
        <FadeUp>
          <div
            className="relative overflow-hidden rounded-3xl border text-center p-12 sm:p-16"
            style={{ background: 'rgba(17,24,39,0.7)', borderColor: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)' }}
          >
            {/* Blobs */}
            <div className="blob-blue w-96 h-64 -top-20 left-1/4" style={{ opacity: 0.4 }} />
            <div className="blob-green w-64 h-32 -bottom-10 right-1/4" style={{ opacity: 0.3 }} />
            <div className="h-px absolute inset-x-0 top-0" style={{ background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.5), transparent)' }} />

            <div className="relative z-10">
              <div
                className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-6"
                style={{ background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.2)' }}
              >
                <Shield className="w-6 h-6" style={{ color: '#3B82F6' }} />
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
                Join 50,000+ Cricket Fans
              </h2>
              <p className="text-slate-400 text-lg max-w-lg mx-auto mb-8">
                Free to play. Real-time predictions. AI insights. Start predicting in under 30 seconds.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/auth/signup" className="btn-primary text-base px-8 py-3.5">
                  <Zap className="w-4 h-4" />
                  Start Predicting — Free
                </Link>
                <Link href="/dashboard" className="btn-ghost text-base px-8 py-3.5">
                  View Live Match
                </Link>
              </div>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* Footer */}
      <footer
        className="border-t"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-bold text-sm text-white">
            FanBattle <span style={{ color: '#3B82F6' }}>AI</span>
          </span>
          <p className="text-xs text-slate-600">
            © 2025 FanBattle AI · Powered by Gemini · Built for IPL fans
          </p>
          <div className="flex items-center gap-1 text-xs text-slate-600">
            <TrendingUp className="w-3 h-3" />
            <span>Live predictions · XP gamification · AI insights</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

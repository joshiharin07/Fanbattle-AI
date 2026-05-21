'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, TrendingUp, BookOpen, Zap, RefreshCw } from 'lucide-react';
import { MOCK_AI_INSIGHTS } from '@/lib/mock-data';
import type { AIInsight } from '@/types';

const TYPE_CONFIG = {
  momentum: { icon: TrendingUp, color: '#3B82F6', label: 'Momentum' },
  player_analysis: { icon: Brain, color: '#A78BFA', label: 'Player Analysis' },
  match_narrative: { icon: BookOpen, color: '#F59E0B', label: 'Match Narrative' },
  prediction_hint: { icon: Zap, color: '#22C55E', label: 'Prediction Hint' },
};

function InsightCard({ insight, index }: { insight: AIInsight; index: number }) {
  const [expanded, setExpanded] = useState(index === 0);
  const cfg = TYPE_CONFIG[insight.type];
  const Icon = cfg.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      onClick={() => setExpanded(!expanded)}
      className="group cursor-pointer rounded-xl overflow-hidden transition-all duration-200"
      style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {/* Top colored strip */}
      <div className="h-0.5" style={{ background: cfg.color }} />

      <div className="p-4">
        <div className="flex items-start gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{ background: cfg.color + '18', border: `1px solid ${cfg.color}30` }}
          >
            <Icon className="w-4 h-4" style={{ color: cfg.color }} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-white leading-tight">{insight.title}</p>
              <span className="text-xs text-slate-500 flex-shrink-0 font-mono">{insight.confidence}%</span>
            </div>

            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">{insight.content}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {!expanded && (
              <p className="text-xs text-slate-500 mt-1 truncate">{insight.content}</p>
            )}
          </div>
        </div>

        {/* Confidence bar */}
        <div className="mt-3 xp-track">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${insight.confidence}%` }}
            transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
            className="h-full rounded-full"
            style={{ background: cfg.color }}
          />
        </div>
      </div>
    </motion.div>
  );
}

function PulsingBrain() {
  const [dots, setDots] = useState('');
  useEffect(() => {
    const t = setInterval(() => setDots((d) => (d.length >= 3 ? '' : d + '.')), 450);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      className="flex items-center gap-3 rounded-xl p-4"
      style={{ background: 'rgba(59,130,246,0.04)', border: '1px solid rgba(59,130,246,0.1)' }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      >
        <Brain className="w-5 h-5" style={{ color: '#3B82F6' }} />
      </motion.div>
      <div>
        <p className="text-sm font-medium text-white">Gemini analyzing{dots}</p>
        <p className="text-xs text-slate-500 mt-0.5">Processing live match data</p>
      </div>
    </div>
  );
}

export function AIInsightsPanel({ matchId }: { matchId: string }) {
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setInsights(MOCK_AI_INSIGHTS);
    setLoading(false);
  };

  const refresh = async () => {
    setRefreshing(true);
    try {
      const res = await fetch('/api/ai/insight', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ matchId }),
      });
      if (res.ok) {
        const d = await res.json();
        setInsights(d.insights || MOCK_AI_INSIGHTS);
      }
    } catch {
      setInsights(MOCK_AI_INSIGHTS);
    }
    setRefreshing(false);
  };

  useEffect(() => { load(); }, [matchId]);

  return (
    <div
      className="rounded-2xl border overflow-hidden"
      style={{
        background: 'rgba(17,24,39,0.7)',
        borderColor: 'rgba(255,255,255,0.07)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-4"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded-lg flex items-center justify-center"
            style={{ background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.2)' }}
          >
            <Brain className="w-3.5 h-3.5" style={{ color: '#3B82F6' }} />
          </div>
          <span className="font-semibold text-white text-sm">AI Insights</span>
          <span
            className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
            style={{ background: 'rgba(59,130,246,0.1)', color: '#60A5FA', border: '1px solid rgba(59,130,246,0.2)' }}
          >
            Gemini
          </span>
        </div>
        <button
          onClick={refresh}
          disabled={refreshing}
          className="flex items-center justify-center w-7 h-7 rounded-lg transition-colors"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.06)',
            color: 'rgba(148,163,184,0.7)',
          }}
        >
          <motion.div
            animate={refreshing ? { rotate: 360 } : {}}
            transition={{ duration: 0.8, repeat: refreshing ? Infinity : 0, ease: 'linear' }}
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </motion.div>
        </button>
      </div>

      <div className="p-4 space-y-3">
        {loading ? (
          <>
            <PulsingBrain />
            <PulsingBrain />
          </>
        ) : (
          insights.map((ins, i) => <InsightCard key={ins.id} insight={ins} index={i} />)
        )}
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { subscribeToLeaderboard } from '@/lib/firebase/firestore';
import { MOCK_LEADERBOARD } from '@/lib/mock-data';
import { formatPoints } from '@/lib/utils';
import type { LeaderboardEntry } from '@/types';
import { useUserStore } from '@/lib/store/userStore';

const PODIUM_COLORS = ['#F59E0B', '#94A3B8', '#CD7F32'];
const PODIUM_LABELS = ['🥇', '🥈', '🥉'];

export function LeaderboardTable() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>(MOCK_LEADERBOARD);
  const [tab, setTab] = useState<'weekly' | 'alltime'>('weekly');
  const { user } = useUserStore();

  useEffect(() => {
    try {
      const unsub = subscribeToLeaderboard((data) => {
        if (data.length > 0) setEntries(data);
      });
      return unsub;
    } catch {
      setEntries(MOCK_LEADERBOARD);
    }
  }, []);

  return (
    <div
      className="rounded-2xl border overflow-hidden"
      style={{
        background: 'rgba(17,24,39,0.6)',
        borderColor: 'rgba(255,255,255,0.07)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Header */}
      <div
        className="px-6 py-5 flex items-center justify-between"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div>
          <p className="label-overline mb-0.5">Global Rankings</p>
          <p className="font-semibold text-white">Leaderboard</p>
        </div>
        {/* Tab toggle */}
        <div
          className="flex rounded-lg p-0.5"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          {(['weekly', 'alltime'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200"
              style={
                tab === t
                  ? { background: 'rgba(59,130,246,0.15)', color: '#60A5FA', border: '1px solid rgba(59,130,246,0.2)' }
                  : { color: 'rgba(148,163,184,0.6)' }
              }
            >
              {t === 'weekly' ? 'Weekly' : 'All Time'}
            </button>
          ))}
        </div>
      </div>

      {/* Podium top 3 */}
      <div
        className="grid grid-cols-3 gap-4 px-6 py-5"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
      >
        {entries.slice(0, 3).map((entry, i) => (
          <motion.div
            key={entry.userId}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="flex flex-col items-center text-center"
          >
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-white text-base font-bold mb-2 relative"
              style={{
                background: PODIUM_COLORS[i] + '18',
                border: `1px solid ${PODIUM_COLORS[i]}40`,
              }}
            >
              {entry.displayName[0]}
              <span className="absolute -top-1.5 -right-1.5 text-base">{PODIUM_LABELS[i]}</span>
            </div>
            <p className="text-xs font-semibold text-white truncate max-w-full">{entry.displayName.split(' ')[0]}</p>
            <p className="text-[10px] font-bold mt-0.5 font-mono" style={{ color: PODIUM_COLORS[i] }}>
              {formatPoints(entry.points)}
            </p>
            <p className="text-[9px] text-slate-600">{entry.accuracy}% acc</p>
          </motion.div>
        ))}
      </div>

      {/* Rest of list */}
      <div>
        {entries.slice(3).map((entry, i) => {
          const isCurrentUser = user?.uid === entry.userId;
          return (
            <motion.div
              key={entry.userId}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 + 0.2 }}
              className={`lb-row ${isCurrentUser ? 'current-user' : ''}`}
            >
              <span
                className="w-6 text-xs font-mono text-center flex-shrink-0"
                style={{ color: 'rgba(100,116,139,0.7)' }}
              >
                {i + 4}
              </span>
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                style={{
                  background: isCurrentUser
                    ? 'rgba(59,130,246,0.2)'
                    : 'rgba(255,255,255,0.05)',
                  border: isCurrentUser
                    ? '1px solid rgba(59,130,246,0.3)'
                    : '1px solid rgba(255,255,255,0.06)',
                }}
              >
                {entry.displayName[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{entry.displayName}</p>
                <p className="text-[10px] text-slate-500">
                  {entry.accuracy}% · {entry.streak > 0 ? `${entry.streak}🔥` : 'no streak'}
                </p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-sm font-bold font-mono" style={{ color: isCurrentUser ? '#60A5FA' : '#f8fafc' }}>
                  {formatPoints(entry.points)}
                </p>
                <p className="text-[9px] text-slate-600">pts</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

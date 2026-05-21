'use client';

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { Innings } from '@/types';

interface RunRateChartProps {
  innings: Innings;
  targetRuns?: number;
}

function generateRunRateData(innings: Innings, targetRuns?: number) {
  const data = [];
  const totalBalls = innings.overs * 6 + innings.balls;

  for (let over = 1; over <= Math.min(innings.overs, 20); over++) {
    const ballsCompleted = over * 6;
    const progressRatio = ballsCompleted / Math.max(totalBalls, 1);
    const runsAtOver = Math.round(innings.runs * progressRatio);
    const rr = over > 0 ? runsAtOver / over : 0;

    data.push({
      over: `${over}`,
      runs: runsAtOver,
      rr: parseFloat(rr.toFixed(2)),
      reqRR: targetRuns ? parseFloat(((targetRuns - runsAtOver) / Math.max(20 - over, 0.1)).toFixed(2)) : undefined,
    });
  }
  return data;
}

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; dataKey: string }>; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-xl px-3 py-2 text-xs"
      style={{
        background: 'rgba(17,24,39,0.97)',
        border: '1px solid rgba(255,255,255,0.1)',
        backdropFilter: 'blur(20px)',
      }}
    >
      <p className="text-slate-400 mb-1 font-mono">Over {label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="font-semibold" style={{ color: p.dataKey === 'rr' ? '#3B82F6' : '#22C55E' }}>
          {p.dataKey === 'rr' ? 'RR' : 'Req RR'}: {p.value}
        </p>
      ))}
    </div>
  );
};

export function RunRateChart({ innings, targetRuns }: RunRateChartProps) {
  const data = generateRunRateData(innings, targetRuns);

  return (
    <div
      className="rounded-2xl border p-5"
      style={{
        background: 'rgba(17,24,39,0.6)',
        borderColor: 'rgba(255,255,255,0.07)',
        backdropFilter: 'blur(20px)',
      }}
    >
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="label-overline">Run Rate</p>
          <p className="text-base font-semibold text-white mt-0.5">Over Progression</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: '#3B82F6' }} />
            Current RR
          </span>
          {targetRuns && (
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full inline-block" style={{ background: '#22C55E', opacity: 0.7 }} />
              Required
            </span>
          )}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={140}>
        <AreaChart data={data} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
          <defs>
            <linearGradient id="rrGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="reqGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22C55E" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
          <XAxis
            dataKey="over"
            tick={{ fontSize: 9, fill: 'rgba(148,163,184,0.4)', fontFamily: 'JetBrains Mono, monospace' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 9, fill: 'rgba(148,163,184,0.4)', fontFamily: 'JetBrains Mono, monospace' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="rr"
            stroke="#3B82F6"
            strokeWidth={1.5}
            fill="url(#rrGrad)"
            dot={false}
            activeDot={{ r: 3, fill: '#3B82F6', strokeWidth: 0 }}
          />
          {targetRuns && (
            <Area
              type="monotone"
              dataKey="reqRR"
              stroke="#22C55E"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              fill="url(#reqGrad)"
              dot={false}
              activeDot={{ r: 3, fill: '#22C55E', strokeWidth: 0 }}
            />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

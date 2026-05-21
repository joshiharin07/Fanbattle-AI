import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { UserLevel } from '@/types';
import { LEVEL_CONFIG, STREAK_MULTIPLIERS } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatOvers(overs: number, balls: number): string {
  return `${overs}.${balls}`;
}

export function formatRunRate(rate: number): string {
  return rate.toFixed(2);
}

export function calculateRequiredRunRate(target: number, currentRuns: number, oversRemaining: number): string {
  const runsNeeded = target - currentRuns;
  if (oversRemaining <= 0) return '∞';
  return (runsNeeded / oversRemaining).toFixed(2);
}

export function getLevelFromXP(xp: number): UserLevel {
  if (xp >= 15000) return 'Diamond';
  if (xp >= 7000) return 'Platinum';
  if (xp >= 3000) return 'Gold';
  if (xp >= 1000) return 'Silver';
  return 'Bronze';
}

export function getLevelProgress(xp: number): number {
  const level = getLevelFromXP(xp);
  const config = LEVEL_CONFIG[level];
  if (config.maxXP === Infinity) return 100;
  const progress = ((xp - config.minXP) / (config.maxXP - config.minXP)) * 100;
  return Math.min(100, Math.max(0, Math.round(progress)));
}

export function getStreakMultiplier(streak: number): number {
  const idx = Math.min(streak, STREAK_MULTIPLIERS.length - 1);
  return STREAK_MULTIPLIERS[idx];
}

export function formatPoints(points: number): string {
  if (points >= 1000) return `${(points / 1000).toFixed(1)}K`;
  return points.toString();
}

export function formatXP(xp: number): string {
  if (xp >= 1000) return `${(xp / 1000).toFixed(1)}K`;
  return xp.toString();
}

export function getBallResultColor(result: string): string {
  switch (result) {
    case '6': return 'six';
    case '4': return 'four';
    case 'W': return 'wicket';
    case '0': return 'dot';
    default: return 'run';
  }
}

export function getTeamInitials(name: string): string {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 3)
    .toUpperCase();
}

export function getRankEmoji(rank: number): string {
  if (rank === 1) return '🥇';
  if (rank === 2) return '🥈';
  if (rank === 3) return '🥉';
  return `#${rank}`;
}

export function timeAgo(dateString: string): string {
  const date = new Date(dateString);
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

export function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

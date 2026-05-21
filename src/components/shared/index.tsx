'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'skeleton bg-gradient-to-r from-muted via-white/5 to-muted bg-[length:400%_100%] rounded-lg',
        className
      )}
      style={{ animation: 'shimmer 1.5s ease-in-out infinite' }}
    />
  );
}

export function ScoreCardSkeleton() {
  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-6 w-16 rounded-full" />
      </div>
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-8 w-20" />
          <Skeleton className="h-4 w-32" />
        </div>
        <Skeleton className="h-10 w-16 rounded-full" />
        <div className="space-y-2 text-right">
          <Skeleton className="h-8 w-20 ml-auto" />
          <Skeleton className="h-4 w-32 ml-auto" />
        </div>
      </div>
      <Skeleton className="h-2 w-full rounded-full" />
    </div>
  );
}

export function InsightCardSkeleton() {
  return (
    <div className="glass-card p-5 space-y-3">
      <div className="flex items-center gap-2">
        <Skeleton className="h-8 w-8 rounded-lg" />
        <Skeleton className="h-5 w-40" />
      </div>
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
      <Skeleton className="h-4 w-4/6" />
      <div className="flex items-center gap-2 pt-1">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-2 w-24 rounded-full" />
      </div>
    </div>
  );
}

export function LeaderboardRowSkeleton() {
  return (
    <div className="flex items-center gap-4 p-4 glass-card">
      <Skeleton className="h-8 w-8 rounded-full" />
      <Skeleton className="h-8 w-8 rounded-full" />
      <div className="flex-1 space-y-1">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-20" />
      </div>
      <Skeleton className="h-6 w-16" />
    </div>
  );
}

// Floating particles animation
export function FloatingParticles() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-brand-orange/40"
          initial={{ x: `${Math.random() * 100}vw`, y: '110vh', opacity: 0 }}
          animate={{
            y: '-10vh',
            opacity: [0, 0.6, 0],
            x: `${Math.random() * 100}vw`,
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            repeat: Infinity,
            delay: i * 1.5,
            ease: 'linear',
          }}
          style={{ width: 2 + Math.random() * 4, height: 2 + Math.random() * 4 }}
        />
      ))}
    </div>
  );
}

// Score number animation
interface AnimatedScoreProps {
  value: number;
  className?: string;
}

export function AnimatedScore({ value, className }: AnimatedScoreProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={value}
        initial={{ y: -10, opacity: 0, scale: 1.2 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 10, opacity: 0 }}
        transition={{ duration: 0.3, type: 'spring', stiffness: 300 }}
        className={className}
      >
        {value}
      </motion.span>
    </AnimatePresence>
  );
}

// XP gain popup
interface XPPopupProps {
  amount: number;
  visible: boolean;
}

export function XPPopup({ amount, visible }: XPPopupProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0, opacity: 1, scale: 0.8 }}
          animate={{ y: -60, opacity: 0, scale: 1.2 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none z-50"
        >
          <span className="text-brand-gold font-bold text-lg text-glow-gold">+{amount} XP</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

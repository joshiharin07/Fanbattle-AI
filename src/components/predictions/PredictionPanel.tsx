'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUserStore } from '@/lib/store/userStore';
import { usePredictionStore } from '@/lib/store/predictionStore';
import { POINTS_CONFIG } from '@/types';
import { formatPoints, getStreakMultiplier } from '@/lib/utils';
import { savePrediction } from '@/lib/firebase/firestore';
import { cn } from '@/lib/utils';
import { Target, ChevronRight, Zap } from 'lucide-react';
import toast from 'react-hot-toast';

const PREDICTION_TYPES = [
  {
    key: 'next_ball' as const,
    label: 'Next Ball',
    options: ['0', '1', '2', '4', '6', 'Wicket'],
    color: '#3B82F6',
  },
  {
    key: 'next_wicket' as const,
    label: 'Next Wicket',
    options: ['Next ball', 'This over', 'Within 3 overs', 'Not this over'],
    color: '#22C55E',
  },
  {
    key: 'match_winner' as const,
    label: 'Match Winner',
    options: ['Mumbai Indians', 'Chennai Super Kings'],
    color: '#F59E0B',
  },
  {
    key: 'top_scorer' as const,
    label: 'Top Scorer',
    options: ['MS Dhoni', 'Jasprit Bumrah', 'Rohit Sharma', 'Ruturaj Gaikwad'],
    color: '#A78BFA',
  },
];

interface PredictionPanelProps {
  matchId: string;
}

export function PredictionPanel({ matchId }: PredictionPanelProps) {
  const { user } = useUserStore();
  const { addPrediction, predictions } = usePredictionStore();
  const [activeType, setActiveType] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const type = PREDICTION_TYPES[activeType];
  const streak = user?.streak || 0;
  const multiplier = getStreakMultiplier(streak);
  const config = POINTS_CONFIG[type.key];
  const recentPrediction = predictions.find((p) => p.type === type.key && p.matchId === matchId);

  const handleSubmit = async () => {
    if (!selectedOption || isSubmitting) return;
    if (!user) { toast.error('Sign in to make predictions'); return; }
    if (recentPrediction) { toast.error('Already predicted for this period'); return; }

    setIsSubmitting(true);
    try {
      const prediction = {
        id: `pred-${Date.now()}`,
        userId: user.uid,
        matchId,
        type: type.key,
        prediction: selectedOption,
        pointsEarned: 0,
        xpEarned: config.xp,
        isCorrect: undefined,
        createdAt: new Date().toISOString(),
      };

      addPrediction(prediction);
      await savePrediction(prediction);
      toast.success(`Prediction locked: ${selectedOption} ✓`, {
        icon: '🎯',
      });
      setSelectedOption(null);
    } catch {
      toast.error('Failed to save prediction');
    }
    setIsSubmitting(false);
  };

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
        className="px-5 pt-5 pb-4"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4" style={{ color: '#3B82F6' }} />
            <span className="font-semibold text-white text-sm">Make a Prediction</span>
          </div>
          {streak > 0 && (
            <div className="tag-blue flex items-center gap-1">
              <span>{streak}🔥</span>
              <span>{multiplier}x</span>
            </div>
          )}
        </div>

        {/* Type tabs */}
        <div className="flex gap-1 mt-4 p-1 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
          {PREDICTION_TYPES.map((t, i) => (
            <button
              key={t.key}
              onClick={() => { setActiveType(i); setSelectedOption(null); }}
              className="flex-1 py-1.5 px-1 rounded-lg text-[10px] font-semibold transition-all duration-200"
              style={
                activeType === i
                  ? { background: t.color + '20', color: t.color, border: `1px solid ${t.color}30` }
                  : { color: 'rgba(148,163,184,0.6)', border: '1px solid transparent' }
              }
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Options */}
      <div className="p-4 space-y-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={type.key}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-2"
          >
            {type.options.map((option) => {
              const isSelected = selectedOption === option;
              return (
                <button
                  key={option}
                  onClick={() => !recentPrediction && setSelectedOption(isSelected ? null : option)}
                  disabled={!!recentPrediction}
                  className={cn(
                    'prediction-option w-full flex items-center justify-between',
                    isSelected && 'selected',
                    recentPrediction && 'opacity-50 cursor-not-allowed'
                  )}
                  style={isSelected ? { borderColor: type.color + '60', background: type.color + '10' } : {}}
                >
                  <span className="text-sm font-medium text-white">{option}</span>
                  <div
                    className="w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all"
                    style={
                      isSelected
                        ? { borderColor: type.color, background: type.color }
                        : { borderColor: 'rgba(255,255,255,0.15)' }
                    }
                  >
                    {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>
                </button>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer / submit */}
      <div className="px-4 pb-4">
        {recentPrediction ? (
          <div
            className="flex items-center gap-2 rounded-xl p-3 text-sm"
            style={{ background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.15)' }}
          >
            <span className="text-xs font-semibold" style={{ color: '#4ADE80' }}>✓ Prediction locked</span>
            <span className="text-xs text-slate-400 ml-auto capitalize">{recentPrediction.prediction}</span>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500 px-1">
              <span>Correct prediction:</span>
              <span className="font-semibold text-slate-300">+{formatPoints(config.correct)} pts · +{config.xp} XP</span>
            </div>
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleSubmit}
              disabled={!selectedOption || isSubmitting}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all"
              style={
                selectedOption && !isSubmitting
                  ? {
                      background: type.color,
                      color: 'white',
                      boxShadow: `0 10px 40px -10px ${type.color}80`,
                    }
                  : {
                      background: 'rgba(255,255,255,0.04)',
                      color: 'rgba(148,163,184,0.5)',
                      cursor: 'not-allowed',
                    }
              }
            >
              {isSubmitting ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                  className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                />
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  Lock Prediction
                  <ChevronRight className="w-3.5 h-3.5" />
                </>
              )}
            </motion.button>
          </div>
        )}
      </div>
    </div>
  );
}

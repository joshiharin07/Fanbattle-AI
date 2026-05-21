import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserStore, UserProfile, UserLevel } from '@/types';
import { getLevelFromXP, getLevelProgress } from '@/lib/utils';

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: true,

      setUser: (user: UserProfile | null) => {
        set({ user, isAuthenticated: !!user, isLoading: false });
      },

      addXP: (amount: number) => {
        const { user } = get();
        if (!user) return;
        const newXP = user.xp + amount;
        const newLevel: UserLevel = getLevelFromXP(newXP);
        const levelProgress = getLevelProgress(newXP);
        set({ user: { ...user, xp: newXP, level: newLevel, levelProgress } });
      },

      addPoints: (amount: number) => {
        const { user } = get();
        if (!user) return;
        set({ user: { ...user, points: user.points + amount } });
      },

      incrementStreak: () => {
        const { user } = get();
        if (!user) return;
        const newStreak = user.streak + 1;
        set({
          user: {
            ...user,
            streak: newStreak,
            longestStreak: Math.max(user.longestStreak, newStreak),
          },
        });
      },

      resetStreak: () => {
        const { user } = get();
        if (!user) return;
        set({ user: { ...user, streak: 0 } });
      },
    }),
    {
      name: 'fanbattle-user',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);

import { create } from 'zustand';
import type { MatchStore, Match } from '@/types';

export const useMatchStore = create<MatchStore>((set) => ({
  currentMatch: null,
  matches: [],
  isLoading: false,

  setCurrentMatch: (match: Match) => set({ currentMatch: match }),
  setMatches: (matches: Match[]) => set({ matches }),
  setLoading: (loading: boolean) => set({ isLoading: loading }),

  updateScore: (innings: 1 | 2, runs: number, wickets: number, overs: number, balls: number) => {
    set((state) => {
      if (!state.currentMatch) return state;
      const match = { ...state.currentMatch };
      if (innings === 1 && match.innings1) {
        match.innings1 = { ...match.innings1, runs, wickets, overs, balls };
      } else if (innings === 2 && match.innings2) {
        match.innings2 = { ...match.innings2, runs, wickets, overs, balls };
      }
      return { currentMatch: match };
    });
  },
}));

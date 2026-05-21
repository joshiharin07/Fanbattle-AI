import { create } from 'zustand';
import type { PredictionStore, Prediction, PredictionType } from '@/types';

export const usePredictionStore = create<PredictionStore>((set) => ({
  predictions: [],
  activePrediction: null,
  isSubmitting: false,

  setPredictions: (predictions: Prediction[]) => set({ predictions }),
  addPrediction: (prediction: Prediction) =>
    set((state) => ({ predictions: [prediction, ...state.predictions] })),
  setActivePrediction: (type: PredictionType | null) => set({ activePrediction: type }),
  setSubmitting: (submitting: boolean) => set({ isSubmitting: submitting }),
}));

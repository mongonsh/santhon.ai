import { create } from 'zustand';
import { ProductRecommendation, HealthPrediction } from '../types';
import { generateProductRecommendations } from '../services/openai';

interface RecommendationState {
  products: ProductRecommendation[];
  isLoading: boolean;
  error: string | null;
  fetchRecommendations: (predictions: HealthPrediction[], destination: string) => Promise<void>;
  reset: () => void;
}

export const useRecommendationStore = create<RecommendationState>((set) => ({
  products: [],
  isLoading: false,
  error: null,

  fetchRecommendations: async (predictions: HealthPrediction[], destination: string) => {
    if (!predictions || predictions.length === 0) {
      set({ 
        error: 'No health predictions available to generate recommendations',
        isLoading: false 
      });
      return;
    }

    set({ isLoading: true, error: null });

    try {
      // Generate product recommendations using OpenAI
      const recommendations = await generateProductRecommendations(predictions, destination);

      set({
        products: recommendations,
        isLoading: false,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch product recommendations';
      set({
        error: errorMessage,
        isLoading: false,
      });
      throw error;
    }
  },

  reset: () => {
    set({
      products: [],
      isLoading: false,
      error: null,
    });
  },
}));

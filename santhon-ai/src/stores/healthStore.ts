import { create } from 'zustand';
import { EnvironmentalData, HealthPrediction } from '../types';
import { getMockEnvironmentalData } from '../services/mockData';
import { analyzeHealthRisks } from '../services/openai';

interface HealthState {
  environmentalData: {
    origin: EnvironmentalData;
    destination: EnvironmentalData;
  } | null;
  healthPredictions: HealthPrediction[];
  isAnalyzing: boolean;
  error: string | null;
  analyzeHealth: (origin: string, destination: string) => Promise<void>;
  reset: () => void;
}

export const useHealthStore = create<HealthState>((set) => ({
  environmentalData: null,
  healthPredictions: [],
  isAnalyzing: false,
  error: null,

  analyzeHealth: async (origin: string, destination: string) => {
    set({ isAnalyzing: true, error: null });

    try {
      // Fetch environmental data for both cities
      const originData = await getMockEnvironmentalData(origin);
      const destinationData = await getMockEnvironmentalData(destination);

      set({
        environmentalData: {
          origin: originData,
          destination: destinationData,
        },
      });

      // Analyze health risks using OpenAI
      const predictions = await analyzeHealthRisks(originData, destinationData);

      set({
        healthPredictions: predictions,
        isAnalyzing: false,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to analyze health risks';
      set({
        error: errorMessage,
        isAnalyzing: false,
      });
      throw error;
    }
  },

  reset: () => {
    set({
      environmentalData: null,
      healthPredictions: [],
      isAnalyzing: false,
      error: null,
    });
  },
}));

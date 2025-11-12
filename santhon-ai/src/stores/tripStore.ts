import { create } from 'zustand';
import { TripData } from '../types';

interface TripState {
  origin: string;
  destination: string;
  startDate: Date | null;
  endDate: Date | null;
  isLoading: boolean;
  error: string | null;
  setOrigin: (city: string) => void;
  setDestination: (city: string) => void;
  setDates: (start: Date, end: Date) => void;
  submitTrip: () => Promise<void>;
  reset: () => void;
}

export const useTripStore = create<TripState>((set, get) => ({
  origin: '',
  destination: '',
  startDate: null,
  endDate: null,
  isLoading: false,
  error: null,

  setOrigin: (city: string) => {
    set({ origin: city, error: null });
  },

  setDestination: (city: string) => {
    set({ destination: city, error: null });
  },

  setDates: (start: Date, end: Date) => {
    set({ startDate: start, endDate: end, error: null });
  },

  submitTrip: async () => {
    const { origin, destination, startDate, endDate } = get();

    // Validate required fields
    if (!origin || !destination || !startDate || !endDate) {
      const missingFields = [];
      if (!origin) missingFields.push('origin city');
      if (!destination) missingFields.push('destination city');
      if (!startDate) missingFields.push('start date');
      if (!endDate) missingFields.push('end date');
      
      set({ 
        error: `Please provide the following: ${missingFields.join(', ')}`,
        isLoading: false 
      });
      throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
    }

    set({ isLoading: true, error: null });

    try {
      // Trip data is valid and ready to be used by other stores
      // The actual health analysis will be triggered by the healthStore
      set({ isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to submit trip';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  reset: () => {
    set({
      origin: '',
      destination: '',
      startDate: null,
      endDate: null,
      isLoading: false,
      error: null,
    });
  },
}));

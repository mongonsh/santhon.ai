import { EnvironmentalData, HealthPrediction, ProductRecommendation } from '../types';

// Sample environmental data for different cities
export const mockEnvironmentalData: Record<string, EnvironmentalData> = {
  'New York': {
    city: 'New York',
    temperature: 22,
    humidity: 65,
    airQuality: {
      aqi: 45,
      pm25: 12,
      pm10: 20,
      pollutants: ['PM2.5', 'O3'],
      timestamp: new Date(),
      category: 'good',
    },
    pollenLevels: {
      tree: 2,
      grass: 3,
      weed: 1,
    },
    altitude: 10,
    timestamp: new Date(),
  },
  'Denver': {
    city: 'Denver',
    temperature: 18,
    humidity: 35,
    airQuality: {
      aqi: 55,
      pm25: 15,
      pm10: 25,
      pollutants: ['PM2.5', 'PM10'],
      timestamp: new Date(),
      category: 'moderate',
    },
    pollenLevels: {
      tree: 5,
      grass: 6,
      weed: 4,
    },
    altitude: 1609,
    timestamp: new Date(),
  },
  'Tokyo': {
    city: 'Tokyo',
    temperature: 25,
    humidity: 75,
    airQuality: {
      aqi: 65,
      pm25: 18,
      pm10: 30,
      pollutants: ['PM2.5', 'PM10', 'NO2'],
      timestamp: new Date(),
      category: 'moderate',
    },
    pollenLevels: {
      tree: 7,
      grass: 4,
      weed: 2,
    },
    altitude: 40,
    timestamp: new Date(),
  },
  'Mexico City': {
    city: 'Mexico City',
    temperature: 20,
    humidity: 50,
    airQuality: {
      aqi: 120,
      pm25: 45,
      pm10: 65,
      pollutants: ['PM2.5', 'PM10', 'O3', 'NO2'],
      timestamp: new Date(),
      category: 'unhealthy',
    },
    pollenLevels: {
      tree: 3,
      grass: 2,
      weed: 3,
    },
    altitude: 2240,
    timestamp: new Date(),
  },
  'London': {
    city: 'London',
    temperature: 15,
    humidity: 80,
    airQuality: {
      aqi: 50,
      pm25: 14,
      pm10: 22,
      pollutants: ['PM2.5', 'NO2'],
      timestamp: new Date(),
      category: 'moderate',
    },
    pollenLevels: {
      tree: 4,
      grass: 5,
      weed: 3,
    },
    altitude: 11,
    timestamp: new Date(),
  },
};

// Sample health predictions
export const mockHealthPredictions: HealthPrediction[] = [
  {
    issue: 'Altitude Sickness',
    severity: 'high',
    explanation: 'Significant altitude change from 10m to 1609m may cause headaches, dizziness, and shortness of breath.',
    category: 'altitude',
  },
  {
    issue: 'Seasonal Allergies',
    severity: 'medium',
    explanation: 'Higher pollen levels (tree: 5, grass: 6) compared to origin may trigger allergic reactions.',
    category: 'allergy',
  },
  {
    issue: 'Dry Skin and Dehydration',
    severity: 'medium',
    explanation: 'Lower humidity (35% vs 65%) can cause dry skin, chapped lips, and increased dehydration risk.',
    category: 'other',
  },
];

// Sample product recommendations
export const mockProductRecommendations: ProductRecommendation[] = [
  {
    id: '1',
    name: 'Altitude Relief Tablets',
    localName: 'Diamox (Acetazolamide)',
    category: 'medication',
    price: 25.99,
    currency: 'USD',
    whereToBuy: 'Walgreens, CVS Pharmacy',
    imageUrl: 'https://via.placeholder.com/150',
    relatedIssues: ['Altitude Sickness'],
  },
  {
    id: '2',
    name: 'Antihistamine Allergy Relief',
    localName: 'Claritin (Loratadine)',
    category: 'medication',
    price: 18.50,
    currency: 'USD',
    whereToBuy: 'Any pharmacy',
    imageUrl: 'https://via.placeholder.com/150',
    relatedIssues: ['Seasonal Allergies'],
  },
  {
    id: '3',
    name: 'Hydrating Moisturizer',
    localName: 'CeraVe Daily Moisturizing Lotion',
    category: 'skincare',
    price: 15.99,
    currency: 'USD',
    whereToBuy: 'Target, Walmart, CVS',
    imageUrl: 'https://via.placeholder.com/150',
    relatedIssues: ['Dry Skin and Dehydration'],
  },
  {
    id: '4',
    name: 'Electrolyte Powder',
    localName: 'Liquid I.V. Hydration Multiplier',
    category: 'supplement',
    price: 24.99,
    currency: 'USD',
    whereToBuy: 'Whole Foods, Amazon',
    imageUrl: 'https://via.placeholder.com/150',
    relatedIssues: ['Altitude Sickness', 'Dry Skin and Dehydration'],
  },
  {
    id: '5',
    name: 'Nasal Spray',
    localName: 'Flonase Allergy Relief',
    category: 'medication',
    price: 21.99,
    currency: 'USD',
    whereToBuy: 'CVS, Walgreens',
    imageUrl: 'https://via.placeholder.com/150',
    relatedIssues: ['Seasonal Allergies'],
  },
  {
    id: '6',
    name: 'Lip Balm with SPF',
    localName: 'Burt\'s Bees Moisturizing Lip Balm',
    category: 'skincare',
    price: 4.99,
    currency: 'USD',
    whereToBuy: 'Any drugstore or supermarket',
    imageUrl: 'https://via.placeholder.com/150',
    relatedIssues: ['Dry Skin and Dehydration'],
  },
];

/**
 * Get mock environmental data for a city
 * Simulates API delay
 */
export const getMockEnvironmentalData = async (city: string): Promise<EnvironmentalData> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Return mock data if available, otherwise return default data
  return mockEnvironmentalData[city] || {
    city,
    temperature: 20,
    humidity: 60,
    airQuality: {
      aqi: 50,
      pm25: 15,
      pm10: 25,
      pollutants: ['PM2.5'],
      timestamp: new Date(),
      category: 'moderate',
    },
    pollenLevels: {
      tree: 3,
      grass: 3,
      weed: 2,
    },
    altitude: 100,
    timestamp: new Date(),
  };
};

/**
 * Get mock health predictions
 * Simulates API delay
 */
export const getMockHealthPredictions = async (): Promise<HealthPrediction[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));
  return mockHealthPredictions;
};

/**
 * Get mock product recommendations
 * Simulates API delay
 */
export const getMockProductRecommendations = async (): Promise<ProductRecommendation[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 600));
  return mockProductRecommendations;
};

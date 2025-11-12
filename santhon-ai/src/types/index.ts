export interface TripData {
  origin: string;
  destination: string;
  startDate: Date;
  endDate: Date;
}

export interface AirQualityData {
  aqi: number;
  pm25: number;
  pm10: number;
  pollutants: string[];
  timestamp: Date;
  category: 'good' | 'moderate' | 'unhealthy' | 'hazardous';
}

export interface PollenData {
  tree: number;
  grass: number;
  weed: number;
}

export interface EnvironmentalData {
  city: string;
  temperature: number;
  humidity: number;
  airQuality: AirQualityData;
  pollenLevels: PollenData;
  altitude: number;
  timestamp: Date;
}

export interface HealthPrediction {
  issue: string;
  severity: 'low' | 'medium' | 'high';
  explanation: string;
  category: 'respiratory' | 'allergy' | 'altitude' | 'other';
}

export interface ProductRecommendation {
  id: string;
  name: string;
  localName: string;
  category: string;
  price: number;
  currency: string;
  whereToBuy: string;
  imageUrl: string;
  relatedIssues: string[];
}

export interface EnvironmentalDifference {
  temperatureDiff: number;
  humidityDiff: number;
  aqiDiff: number;
  pollenDiff: {
    tree: number;
    grass: number;
    weed: number;
  };
  altitudeDiff: number;
}

export interface TravelerReview {
  id: string;
  origin: string;
  destination: string;
  travelDate: Date;
  healthIssues: string[];
  helpfulProducts: string[];
  rating: number;
  comment: string;
}

export interface MonitoringAlert {
  id: string;
  type: 'air-quality' | 'pollen' | 'weather';
  severity: 'warning' | 'danger';
  message: string;
  timestamp: Date;
  dismissed: boolean;
}

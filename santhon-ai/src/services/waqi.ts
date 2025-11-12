import { AirQualityData } from '../types';

const WAQI_API_TOKEN = process.env.EXPO_PUBLIC_WAQI_API_TOKEN || 'd28016de9fc5c61dbc0f19d19ce5fd2c1e4e7e85';
const WAQI_API_BASE_URL = process.env.EXPO_PUBLIC_WAQI_API_BASE_URL || 'https://api.waqi.info';

interface WAQIResponse {
  status: string;
  data: {
    aqi: number;
    idx: number;
    city: {
      name: string;
      geo: [number, number];
    };
    time: {
      s: string;
      tz: string;
    };
    iaqi: {
      pm25?: { v: number };
      pm10?: { v: number };
      o3?: { v: number };
      no2?: { v: number };
      so2?: { v: number };
      co?: { v: number };
    };
  };
}

/**
 * Get air quality category based on AQI value
 */
export const getAQICategory = (aqi: number): 'good' | 'moderate' | 'unhealthy' | 'hazardous' => {
  if (aqi <= 50) return 'good';
  if (aqi <= 100) return 'moderate';
  if (aqi <= 200) return 'unhealthy';
  return 'hazardous';
};

/**
 * Get AQI description based on category
 */
export const getAQIDescription = (aqi: number): string => {
  if (aqi <= 50) return 'Air quality is satisfactory, and air pollution poses little or no risk.';
  if (aqi <= 100) return 'Air quality is acceptable. However, there may be a risk for some people.';
  if (aqi <= 150) return 'Members of sensitive groups may experience health effects.';
  if (aqi <= 200) return 'Some members of the general public may experience health effects.';
  if (aqi <= 300) return 'Health alert: The risk of health effects is increased for everyone.';
  return 'Health warning of emergency conditions: everyone is more likely to be affected.';
};

/**
 * Get health recommendations based on AQI
 */
export const getHealthRecommendations = (aqi: number): string => {
  if (aqi <= 50) return 'Air quality is good! Perfect time for outdoor activities and exercise.';
  if (aqi <= 100) return 'Air quality is acceptable. Unusually sensitive people should consider limiting prolonged outdoor exertion.';
  if (aqi <= 150) return 'Sensitive groups should reduce prolonged or heavy outdoor exertion.';
  if (aqi <= 200) return 'Everyone should reduce prolonged or heavy outdoor exertion.';
  if (aqi <= 300) return 'Everyone should avoid prolonged or heavy outdoor exertion. Sensitive groups should remain indoors.';
  return 'Everyone should avoid all outdoor exertion. Remain indoors and keep activity levels low.';
};

/**
 * Fetch air quality data by coordinates
 */
export const getAirQualityByCoordinates = async (
  latitude: number,
  longitude: number
): Promise<AirQualityData & { city: string }> => {
  try {
    const url = `${WAQI_API_BASE_URL}/feed/geo:${latitude};${longitude}/?token=${WAQI_API_TOKEN}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`WAQI API error: ${response.status}`);
    }

    const data: WAQIResponse = await response.json();

    if (data.status !== 'ok') {
      throw new Error('Failed to fetch air quality data');
    }

    const pollutants: string[] = [];
    if (data.data.iaqi.pm25) pollutants.push('PM2.5');
    if (data.data.iaqi.pm10) pollutants.push('PM10');
    if (data.data.iaqi.o3) pollutants.push('O3');
    if (data.data.iaqi.no2) pollutants.push('NO2');
    if (data.data.iaqi.so2) pollutants.push('SO2');
    if (data.data.iaqi.co) pollutants.push('CO');

    return {
      city: data.data.city.name,
      aqi: data.data.aqi,
      pm25: data.data.iaqi.pm25?.v || 0,
      pm10: data.data.iaqi.pm10?.v || 0,
      pollutants,
      timestamp: new Date(data.data.time.s),
      category: getAQICategory(data.data.aqi),
    };
  } catch (error) {
    console.error('Error fetching air quality data:', error);
    throw error;
  }
};

/**
 * Fetch air quality data by city name
 */
export const getAirQualityByCity = async (city: string): Promise<AirQualityData & { city: string }> => {
  try {
    const url = `${WAQI_API_BASE_URL}/feed/${encodeURIComponent(city)}/?token=${WAQI_API_TOKEN}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`WAQI API error: ${response.status}`);
    }

    const data: WAQIResponse = await response.json();

    if (data.status !== 'ok') {
      throw new Error('Failed to fetch air quality data');
    }

    const pollutants: string[] = [];
    if (data.data.iaqi.pm25) pollutants.push('PM2.5');
    if (data.data.iaqi.pm10) pollutants.push('PM10');
    if (data.data.iaqi.o3) pollutants.push('O3');
    if (data.data.iaqi.no2) pollutants.push('NO2');
    if (data.data.iaqi.so2) pollutants.push('SO2');
    if (data.data.iaqi.co) pollutants.push('CO');

    return {
      city: data.data.city.name,
      aqi: data.data.aqi,
      pm25: data.data.iaqi.pm25?.v || 0,
      pm10: data.data.iaqi.pm10?.v || 0,
      pollutants,
      timestamp: new Date(data.data.time.s),
      category: getAQICategory(data.data.aqi),
    };
  } catch (error) {
    console.error('Error fetching air quality data:', error);
    throw error;
  }
};

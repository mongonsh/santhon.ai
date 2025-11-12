import OpenAI from 'openai';
import { EnvironmentalData, HealthPrediction, ProductRecommendation } from '../types';

// Initialize OpenAI client
// In Expo, environment variables need EXPO_PUBLIC_ prefix to be accessible
const openai = new OpenAI({
  apiKey: process.env.EXPO_PUBLIC_OPENAI_API_KEY || '',
  dangerouslyAllowBrowser: true, // Required for React Native
});

/**
 * Calculate environmental differences between origin and destination
 */
const calculateEnvironmentalDifferences = (
  origin: EnvironmentalData,
  destination: EnvironmentalData
) => {
  return {
    temperatureDiff: destination.temperature - origin.temperature,
    humidityDiff: destination.humidity - origin.humidity,
    aqiDiff: destination.airQuality.aqi - origin.airQuality.aqi,
    pollenDiff: {
      tree: destination.pollenLevels.tree - origin.pollenLevels.tree,
      grass: destination.pollenLevels.grass - origin.pollenLevels.grass,
      weed: destination.pollenLevels.weed - origin.pollenLevels.weed,
    },
    altitudeDiff: destination.altitude - origin.altitude,
  };
};

/**
 * Analyze health risks based on environmental data differences
 * Uses OpenAI GPT-4 to generate personalized health predictions
 */
export const analyzeHealthRisks = async (
  originData: EnvironmentalData,
  destinationData: EnvironmentalData
): Promise<HealthPrediction[]> => {
  try {
    const differences = calculateEnvironmentalDifferences(originData, destinationData);

    const prompt = `You are a travel health advisor. Analyze the environmental differences between two cities and predict potential health issues a traveler might face.

Origin City: ${originData.city}
- Temperature: ${originData.temperature}°C
- Humidity: ${originData.humidity}%
- Air Quality Index: ${originData.airQuality.aqi} (${originData.airQuality.category})
- Pollen Levels - Tree: ${originData.pollenLevels.tree}, Grass: ${originData.pollenLevels.grass}, Weed: ${originData.pollenLevels.weed}
- Altitude: ${originData.altitude}m

Destination City: ${destinationData.city}
- Temperature: ${destinationData.temperature}°C
- Humidity: ${destinationData.humidity}%
- Air Quality Index: ${destinationData.airQuality.aqi} (${destinationData.airQuality.category})
- Pollen Levels - Tree: ${destinationData.pollenLevels.tree}, Grass: ${destinationData.pollenLevels.grass}, Weed: ${destinationData.pollenLevels.weed}
- Altitude: ${destinationData.altitude}m

Environmental Differences:
- Temperature change: ${differences.temperatureDiff}°C
- Humidity change: ${differences.humidityDiff}%
- AQI change: ${differences.aqiDiff}
- Altitude change: ${differences.altitudeDiff}m
- Pollen changes - Tree: ${differences.pollenDiff.tree}, Grass: ${differences.pollenDiff.grass}, Weed: ${differences.pollenDiff.weed}

Based on these differences, identify 3-5 potential health issues the traveler might experience. For each issue, provide:
1. Issue name
2. Severity (low, medium, or high)
3. Brief explanation (1-2 sentences)
4. Category (respiratory, allergy, altitude, or other)

Return ONLY a valid JSON array with this exact structure:
[
  {
    "issue": "string",
    "severity": "low" | "medium" | "high",
    "explanation": "string",
    "category": "respiratory" | "allergy" | "altitude" | "other"
  }
]`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a travel health advisor specializing in environmental health risks. Always respond with valid JSON only.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    // Parse the JSON response
    const predictions: HealthPrediction[] = JSON.parse(content);
    return predictions;
  } catch (error) {
    console.error('Error analyzing health risks:', error);
    throw new Error('Failed to analyze health risks. Please try again.');
  }
};

/**
 * Generate product recommendations based on health predictions
 * Uses OpenAI GPT-4 to suggest location-specific products
 */
export const generateProductRecommendations = async (
  healthPredictions: HealthPrediction[],
  destination: string
): Promise<ProductRecommendation[]> => {
  try {
    const issuesList = healthPredictions
      .map((p, i) => `${i + 1}. ${p.issue} (${p.severity} severity) - ${p.explanation}`)
      .join('\n');

    const prompt = `You are a travel health advisor. Based on the following predicted health issues for a traveler going to ${destination}, recommend 4-6 specific products they should purchase locally.

Predicted Health Issues:
${issuesList}

For each product recommendation, provide:
1. Product name (generic/common name)
2. Local name (brand name commonly available in ${destination})
3. Category (medication, supplement, skincare, or protective-gear)
4. Estimated price in local currency
5. Currency code
6. Where to buy (specific store names or types)
7. Which health issues it addresses (use exact issue names from the list above)

Return ONLY a valid JSON array with this exact structure:
[
  {
    "id": "unique-id",
    "name": "string",
    "localName": "string",
    "category": "medication" | "supplement" | "skincare" | "protective-gear",
    "price": number,
    "currency": "string",
    "whereToBuy": "string",
    "imageUrl": "https://via.placeholder.com/150",
    "relatedIssues": ["string"]
  }
]`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a travel health advisor specializing in product recommendations. Always respond with valid JSON only.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 1500,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    // Parse the JSON response
    const recommendations: ProductRecommendation[] = JSON.parse(content);
    return recommendations;
  } catch (error) {
    console.error('Error generating product recommendations:', error);
    throw new Error('Failed to generate product recommendations. Please try again.');
  }
};

/**
 * Chat with AI assistant
 * General purpose chat for health and wellness questions
 */
export const chatWithAI = async (message: string): Promise<string> => {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful health and wellness assistant. Provide accurate, friendly, and concise advice about health, fitness, nutrition, mental wellness, and travel health. Always remind users to consult healthcare professionals for serious medical concerns.',
        },
        {
          role: 'user',
          content: message,
        },
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    return content;
  } catch (error) {
    console.error('Error chatting with AI:', error);
    throw new Error('Failed to get response. Please try again.');
  }
};

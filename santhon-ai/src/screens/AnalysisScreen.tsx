import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { useHealthStore } from '../stores/healthStore';
import { useTripStore } from '../stores/tripStore';
import { HealthRiskCard } from '../components/HealthRiskCard';
import { EnvironmentalData } from '../types';

interface AnalysisScreenProps {
  onViewRecommendations: () => void;
}

export const AnalysisScreen: React.FC<AnalysisScreenProps> = ({ onViewRecommendations }) => {
  const { origin, destination } = useTripStore();
  const { environmentalData, healthPredictions, isAnalyzing, error, analyzeHealth } = useHealthStore();

  useEffect(() => {
    if (origin && destination && !environmentalData && !isAnalyzing) {
      analyzeHealth(origin, destination);
    }
  }, [origin, destination]);

  const renderEnvironmentalComparison = () => {
    if (!environmentalData) return null;

    const { origin: originData, destination: destData } = environmentalData;

    return (
      <View style={styles.comparisonSection}>
        <Text style={styles.sectionTitle}>Environmental Comparison</Text>
        <Text style={styles.comparisonSubtitle}>
          {originData.city} → {destData.city}
        </Text>

        <View style={styles.comparisonGrid}>
          {renderComparisonItem(
            '🌡️',
            'Temperature',
            `${originData.temperature}°C`,
            `${destData.temperature}°C`,
            destData.temperature - originData.temperature
          )}
          {renderComparisonItem(
            '💧',
            'Humidity',
            `${originData.humidity}%`,
            `${destData.humidity}%`,
            destData.humidity - originData.humidity
          )}
          {renderComparisonItem(
            '🌫️',
            'Air Quality (AQI)',
            `${originData.airQuality.aqi}`,
            `${destData.airQuality.aqi}`,
            destData.airQuality.aqi - originData.airQuality.aqi
          )}
          {renderComparisonItem(
            '⛰️',
            'Altitude',
            `${originData.altitude}m`,
            `${destData.altitude}m`,
            destData.altitude - originData.altitude
          )}
          {renderComparisonItem(
            '🌸',
            'Pollen (Tree)',
            `${originData.pollenLevels.tree}`,
            `${destData.pollenLevels.tree}`,
            destData.pollenLevels.tree - originData.pollenLevels.tree
          )}
          {renderComparisonItem(
            '🌾',
            'Pollen (Grass)',
            `${originData.pollenLevels.grass}`,
            `${destData.pollenLevels.grass}`,
            destData.pollenLevels.grass - originData.pollenLevels.grass
          )}
        </View>
      </View>
    );
  };

  const renderComparisonItem = (
    icon: string,
    label: string,
    originValue: string,
    destValue: string,
    diff: number
  ) => {
    const diffColor = diff > 0 ? '#F44336' : diff < 0 ? '#4CAF50' : '#999';
    const diffText = diff > 0 ? `+${diff.toFixed(1)}` : diff < 0 ? diff.toFixed(1) : '0';

    return (
      <View style={styles.comparisonItem}>
        <Text style={styles.comparisonIcon}>{icon}</Text>
        <Text style={styles.comparisonLabel}>{label}</Text>
        <View style={styles.comparisonValues}>
          <Text style={styles.comparisonOrigin}>{originValue}</Text>
          <Text style={styles.comparisonArrow}>→</Text>
          <Text style={styles.comparisonDest}>{destValue}</Text>
        </View>
        <Text style={[styles.comparisonDiff, { color: diffColor }]}>
          {diffText}
        </Text>
      </View>
    );
  };

  const renderHealthPredictions = () => {
    if (healthPredictions.length === 0) {
      return (
        <View style={styles.noPredictionsContainer}>
          <Text style={styles.noPredictionsIcon}>✅</Text>
          <Text style={styles.noPredictionsText}>
            No significant health risks detected for this trip!
          </Text>
        </View>
      );
    }

    return (
      <View style={styles.predictionsSection}>
        <Text style={styles.sectionTitle}>Health Risk Analysis</Text>
        <Text style={styles.predictionsSubtitle}>
          {healthPredictions.length} potential {healthPredictions.length === 1 ? 'issue' : 'issues'} identified
        </Text>
        {healthPredictions.map((prediction, index) => (
          <HealthRiskCard key={index} prediction={prediction} />
        ))}
      </View>
    );
  };

  if (isAnalyzing) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Analyzing health risks...</Text>
          <Text style={styles.loadingSubtext}>
            Comparing environmental conditions between {origin} and {destination}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={styles.errorTitle}>Analysis Failed</Text>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => analyzeHealth(origin, destination)}
          >
            <Text style={styles.retryButtonText}>Retry Analysis</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Health Analysis</Text>
          <Text style={styles.headerSubtitle}>
            {origin} → {destination}
          </Text>
        </View>

        {/* Environmental Comparison */}
        {renderEnvironmentalComparison()}

        {/* Health Predictions */}
        {renderHealthPredictions()}

        {/* View Recommendations Button */}
        {healthPredictions.length > 0 && (
          <TouchableOpacity
            style={styles.recommendationsButton}
            onPress={onViewRecommendations}
          >
            <Text style={styles.recommendationsButtonText}>
              View Product Recommendations
            </Text>
            <Text style={styles.recommendationsButtonIcon}>→</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
  },
  comparisonSection: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  comparisonSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  comparisonGrid: {
    gap: 12,
  },
  comparisonItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
  },
  comparisonIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  comparisonLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    flex: 1,
  },
  comparisonValues: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  comparisonOrigin: {
    fontSize: 12,
    color: '#666',
  },
  comparisonArrow: {
    fontSize: 12,
    color: '#999',
    marginHorizontal: 4,
  },
  comparisonDest: {
    fontSize: 12,
    color: '#333',
    fontWeight: '600',
  },
  comparisonDiff: {
    fontSize: 12,
    fontWeight: '600',
    minWidth: 40,
    textAlign: 'right',
  },
  predictionsSection: {
    marginBottom: 20,
  },
  predictionsSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  noPredictionsContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 40,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  noPredictionsIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  noPredictionsText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  recommendationsButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  recommendationsButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  recommendationsButtonIcon: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  loadingText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginTop: 16,
    marginBottom: 8,
  },
  loadingSubtext: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  errorIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  errorText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

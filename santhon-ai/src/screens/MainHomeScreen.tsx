import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { getCurrentLocation } from '../services/location';
import { getAirQualityByCoordinates, getAQIDescription, getHealthRecommendations } from '../services/waqi';
import { AirQualityData } from '../types';

export const MainHomeScreen: React.FC = () => {
  const [location, setLocation] = useState<{ latitude: number; longitude: number; city: string } | null>(null);
  const [airQuality, setAirQuality] = useState<(AirQualityData & { city: string }) | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      setError(null);
      
      // Get current location
      const currentLocation = await getCurrentLocation();
      
      // Get air quality data
      const aqiData = await getAirQualityByCoordinates(
        currentLocation.latitude,
        currentLocation.longitude
      );

      setLocation({
        ...currentLocation,
        city: aqiData.city,
      });
      setAirQuality(aqiData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getAQIColor = (aqi: number) => {
    if (aqi <= 50) return '#4CAF50';
    if (aqi <= 100) return '#FFC107';
    if (aqi <= 150) return '#FF9800';
    if (aqi <= 200) return '#F44336';
    if (aqi <= 300) return '#9C27B0';
    return '#7B1FA2';
  };

  const getAQILabel = (aqi: number) => {
    if (aqi <= 50) return 'Good';
    if (aqi <= 100) return 'Moderate';
    if (aqi <= 150) return 'Unhealthy for Sensitive Groups';
    if (aqi <= 200) return 'Unhealthy';
    if (aqi <= 300) return 'Very Unhealthy';
    return 'Hazardous';
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Getting your location...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorTitle}>Unable to Load Data</Text>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchData}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>{getGreeting()}</Text>
          <Text style={styles.subtitle}>Air Quality Report</Text>
        </View>
        <TouchableOpacity style={styles.locationButton}>
          <Text style={styles.locationIcon}>📍</Text>
        </TouchableOpacity>
      </View>

      {/* Main AQI Card */}
      {airQuality && (
        <View style={[styles.aqiCard, { backgroundColor: getAQIColor(airQuality.aqi) }]}>
          <Text style={styles.cityName}>{airQuality.city}</Text>
          <Text style={styles.aqiValue}>{airQuality.aqi}</Text>
          <Text style={styles.aqiUnit}>AQI</Text>
          <Text style={styles.aqiLabel}>{getAQILabel(airQuality.aqi)}</Text>
          <Text style={styles.aqiDescription}>
            {getAQIDescription(airQuality.aqi)}
          </Text>
        </View>
      )}

      {/* Location Info */}
      {location && (
        <View style={styles.locationCard}>
          <Text style={styles.locationTitle}>📍 {location.city}</Text>
          <Text style={styles.coordinates}>
            Coordinates: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
          </Text>
        </View>
      )}

      {/* Health Recommendations */}
      {airQuality && (
        <View style={styles.recommendationsCard}>
          <Text style={styles.recommendationsTitle}>💙 Health Recommendations</Text>
          <Text style={styles.recommendationsText}>
            {getHealthRecommendations(airQuality.aqi)}
          </Text>
        </View>
      )}

      {/* Air Quality Details */}
      {airQuality && (
        <View style={styles.detailsSection}>
          <Text style={styles.detailsTitle}>Air Quality Details</Text>
          
          <View style={styles.detailsGrid}>
            <View style={styles.detailCard}>
              <Text style={styles.detailLabel}>● PM2.5</Text>
              <Text style={styles.detailValue}>{airQuality.pm25}</Text>
              <Text style={styles.detailUnit}>μg/m³</Text>
              <Text style={styles.detailDescription}>
                Fine particles that can penetrate deep into lungs
              </Text>
            </View>

            <View style={styles.detailCard}>
              <Text style={styles.detailLabel}>● PM10</Text>
              <Text style={styles.detailValue}>{airQuality.pm10}</Text>
              <Text style={styles.detailUnit}>μg/m³</Text>
              <Text style={styles.detailDescription}>
                Coarse particles from dust and pollen
              </Text>
            </View>
          </View>

          {/* Pollutants */}
          {airQuality.pollutants.length > 0 && (
            <View style={styles.pollutantsCard}>
              <Text style={styles.pollutantsTitle}>Detected Pollutants</Text>
              <View style={styles.pollutantsList}>
                {airQuality.pollutants.map((pollutant, index) => (
                  <View key={index} style={styles.pollutantTag}>
                    <Text style={styles.pollutantText}>{pollutant}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4F8',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F0F4F8',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    backgroundColor: '#F0F4F8',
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  locationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  locationIcon: {
    fontSize: 20,
  },
  aqiCard: {
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  cityName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 16,
  },
  aqiValue: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#fff',
    lineHeight: 80,
  },
  aqiUnit: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
    marginBottom: 8,
  },
  aqiLabel: {
    fontSize: 24,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  aqiDescription: {
    fontSize: 14,
    color: '#fff',
    textAlign: 'center',
    opacity: 0.95,
    lineHeight: 20,
  },
  locationCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  locationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  coordinates: {
    fontSize: 14,
    color: '#666',
  },
  recommendationsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  recommendationsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  recommendationsText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  detailsSection: {
    marginTop: 8,
  },
  detailsTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  detailsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  detailCard: {
    flex: 1,
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 16,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1976D2',
    marginBottom: 8,
  },
  detailValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  detailUnit: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  detailDescription: {
    fontSize: 11,
    color: '#666',
    lineHeight: 16,
  },
  pollutantsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  pollutantsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  pollutantsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pollutantTag: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  pollutantText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#666',
  },
});

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { TripInput } from '../components/TripInput';

interface HomeScreenProps {
  onTripSubmit: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onTripSubmit }) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Santhon AI</Text>
          <Text style={styles.headerSubtitle}>
            Travel Health Intelligence
          </Text>
          <Text style={styles.headerDescription}>
            Analyze environmental differences and get personalized health recommendations for your destination
          </Text>
        </View>

        {/* Trip Input Component */}
        <TripInput onSubmit={onTripSubmit} />

        {/* Info Section */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>How it works</Text>
          <View style={styles.infoItem}>
            <Text style={styles.infoIcon}>🌍</Text>
            <Text style={styles.infoText}>
              Enter your origin and destination cities
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoIcon}>🔍</Text>
            <Text style={styles.infoText}>
              We analyze climate, air quality, pollen, and altitude differences
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoIcon}>🤖</Text>
            <Text style={styles.infoText}>
              AI predicts potential health issues you might face
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoIcon}>💊</Text>
            <Text style={styles.infoText}>
              Get recommendations for local products to help you prepare
            </Text>
          </View>
        </View>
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
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  headerDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  infoSection: {
    marginTop: 32,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    flex: 1,
    lineHeight: 20,
  },
});

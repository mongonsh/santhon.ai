import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { useRecommendationStore } from '../stores/recommendationStore';
import { useHealthStore } from '../stores/healthStore';
import { useTripStore } from '../stores/tripStore';
import { ProductCard } from '../components/ProductCard';

export const RecommendationsScreen: React.FC = () => {
  const { destination } = useTripStore();
  const { healthPredictions } = useHealthStore();
  const { products, isLoading, error, fetchRecommendations } = useRecommendationStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    if (healthPredictions.length > 0 && products.length === 0 && !isLoading) {
      fetchRecommendations(healthPredictions, destination);
    }
  }, [healthPredictions, destination]);

  const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const totalCost = filteredProducts.reduce((sum, product) => sum + product.price, 0);
  const currency = products.length > 0 ? products[0].currency : '';

  const renderCategoryTabs = () => {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryTabs}
        contentContainerStyle={styles.categoryTabsContent}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryTab,
              selectedCategory === category && styles.categoryTabActive,
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text
              style={[
                styles.categoryTabText,
                selectedCategory === category && styles.categoryTabTextActive,
              ]}
            >
              {category === 'all' ? 'All Products' : category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  };

  const renderProductGrid = () => {
    if (filteredProducts.length === 0) {
      return (
        <View style={styles.noProductsContainer}>
          <Text style={styles.noProductsIcon}>📦</Text>
          <Text style={styles.noProductsText}>
            No products found in this category
          </Text>
        </View>
      );
    }

    return (
      <View style={styles.productGrid}>
        {filteredProducts.map((product) => (
          <View key={product.id} style={styles.productCardWrapper}>
            <ProductCard product={product} />
          </View>
        ))}
      </View>
    );
  };

  const renderSummary = () => {
    if (filteredProducts.length === 0) return null;

    return (
      <View style={styles.summarySection}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Products shown:</Text>
          <Text style={styles.summaryValue}>{filteredProducts.length}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Estimated total:</Text>
          <Text style={styles.summaryValueHighlight}>
            {currency} {totalCost.toFixed(2)}
          </Text>
        </View>
        <Text style={styles.summaryNote}>
          Prices are approximate and may vary by location
        </Text>
      </View>
    );
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Finding products...</Text>
          <Text style={styles.loadingSubtext}>
            Searching for health products available in {destination}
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
          <Text style={styles.errorTitle}>Failed to Load Recommendations</Text>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => fetchRecommendations(healthPredictions, destination)}
          >
            <Text style={styles.retryButtonText}>Retry</Text>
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
          <Text style={styles.headerTitle}>Product Recommendations</Text>
          <Text style={styles.headerSubtitle}>
            Health products available in {destination}
          </Text>
        </View>

        {/* Category Tabs */}
        {products.length > 0 && renderCategoryTabs()}

        {/* Summary Section */}
        {renderSummary()}

        {/* Product Grid */}
        {renderProductGrid()}

        {/* Info Footer */}
        {products.length > 0 && (
          <View style={styles.infoFooter}>
            <Text style={styles.infoFooterIcon}>💡</Text>
            <Text style={styles.infoFooterText}>
              These recommendations are based on your health risk analysis. 
              Consult with a healthcare professional before taking any new medications.
            </Text>
          </View>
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
    paddingBottom: 20,
  },
  header: {
    padding: 20,
    paddingBottom: 16,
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
  categoryTabs: {
    marginBottom: 16,
  },
  categoryTabsContent: {
    paddingHorizontal: 20,
    gap: 8,
  },
  categoryTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    marginRight: 8,
  },
  categoryTabActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  categoryTabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
    textTransform: 'capitalize',
  },
  categoryTabTextActive: {
    color: '#fff',
  },
  summarySection: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  summaryValueHighlight: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2E7D32',
  },
  summaryNote: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
    fontStyle: 'italic',
  },
  productGrid: {
    paddingHorizontal: 20,
  },
  productCardWrapper: {
    marginBottom: 0,
  },
  noProductsContainer: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 40,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  noProductsIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  noProductsText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  infoFooter: {
    flexDirection: 'row',
    backgroundColor: '#FFF3E0',
    marginHorizontal: 20,
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: 'flex-start',
  },
  infoFooterIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  infoFooterText: {
    flex: 1,
    fontSize: 12,
    color: '#E65100',
    lineHeight: 18,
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

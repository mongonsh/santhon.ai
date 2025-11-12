import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { HealthPrediction } from '../types';

interface HealthRiskCardProps {
  prediction: HealthPrediction;
}

export const HealthRiskCard: React.FC<HealthRiskCardProps> = ({ prediction }) => {
  const [expanded, setExpanded] = useState(false);

  const getSeverityColor = (severity: 'low' | 'medium' | 'high'): string => {
    switch (severity) {
      case 'low':
        return '#4CAF50'; // Green
      case 'medium':
        return '#FF9800'; // Orange
      case 'high':
        return '#F44336'; // Red
      default:
        return '#999';
    }
  };

  const getSeverityLabel = (severity: 'low' | 'medium' | 'high'): string => {
    switch (severity) {
      case 'low':
        return 'Low Risk';
      case 'medium':
        return 'Medium Risk';
      case 'high':
        return 'High Risk';
      default:
        return 'Unknown';
    }
  };

  const getCategoryIcon = (category: string): string => {
    switch (category) {
      case 'respiratory':
        return '🫁';
      case 'allergy':
        return '🤧';
      case 'altitude':
        return '⛰️';
      case 'other':
        return '⚠️';
      default:
        return '💊';
    }
  };

  const severityColor = getSeverityColor(prediction.severity);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => setExpanded(!expanded)}
      activeOpacity={0.7}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.categoryIcon}>{getCategoryIcon(prediction.category)}</Text>
          <View style={styles.headerText}>
            <Text style={styles.issue}>{prediction.issue}</Text>
            <Text style={styles.category}>{prediction.category}</Text>
          </View>
        </View>
        <View style={[styles.severityBadge, { backgroundColor: severityColor }]}>
          <Text style={styles.severityText}>{getSeverityLabel(prediction.severity)}</Text>
        </View>
      </View>

      {/* Severity Indicator Bar */}
      <View style={styles.severityBar}>
        <View
          style={[
            styles.severityBarFill,
            {
              backgroundColor: severityColor,
              width: prediction.severity === 'low' ? '33%' : prediction.severity === 'medium' ? '66%' : '100%',
            },
          ]}
        />
      </View>

      {/* Expandable Explanation */}
      {expanded && (
        <View style={styles.explanationContainer}>
          <Text style={styles.explanationLabel}>Details:</Text>
          <Text style={styles.explanationText}>{prediction.explanation}</Text>
        </View>
      )}

      {/* Expand Indicator */}
      <View style={styles.expandIndicator}>
        <Text style={styles.expandText}>
          {expanded ? 'Tap to collapse' : 'Tap for details'}
        </Text>
        <Text style={styles.expandIcon}>{expanded ? '▲' : '▼'}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  issue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  category: {
    fontSize: 12,
    color: '#666',
    textTransform: 'capitalize',
  },
  severityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginLeft: 8,
  },
  severityText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  severityBar: {
    height: 4,
    backgroundColor: '#eee',
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 12,
  },
  severityBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  explanationContainer: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  explanationLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    marginBottom: 6,
  },
  explanationText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  expandIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  expandText: {
    fontSize: 12,
    color: '#999',
    marginRight: 4,
  },
  expandIcon: {
    fontSize: 10,
    color: '#999',
  },
});

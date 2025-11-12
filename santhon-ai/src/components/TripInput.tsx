import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { useTripStore } from '../stores/tripStore';

interface TripInputProps {
  onSubmit?: () => void;
}

export const TripInput: React.FC<TripInputProps> = ({ onSubmit }) => {
  const {
    origin,
    destination,
    startDate,
    endDate,
    isLoading,
    error,
    setOrigin,
    setDestination,
    setDates,
    submitTrip,
  } = useTripStore();

  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);

  const handleSubmit = async () => {
    try {
      await submitTrip();
      if (onSubmit) {
        onSubmit();
      }
    } catch (error) {
      // Error is already handled in the store
    }
  };

  const formatDate = (date: Date | null): string => {
    if (!date) return 'Select date';
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleStartDateChange = (days: number) => {
    const newDate = new Date();
    newDate.setDate(newDate.getDate() + days);
    setDates(newDate, endDate || new Date(newDate.getTime() + 7 * 24 * 60 * 60 * 1000));
    setShowStartDatePicker(false);
  };

  const handleEndDateChange = (days: number) => {
    const newDate = new Date();
    newDate.setDate(newDate.getDate() + days);
    if (startDate) {
      setDates(startDate, newDate);
    }
    setShowEndDatePicker(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Plan Your Trip</Text>

      {/* Origin Input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Origin City</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter origin city"
          value={origin}
          onChangeText={setOrigin}
          editable={!isLoading}
        />
      </View>

      {/* Destination Input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Destination City</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter destination city"
          value={destination}
          onChangeText={setDestination}
          editable={!isLoading}
        />
      </View>

      {/* Start Date Picker */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Start Date</Text>
        <TouchableOpacity
          style={styles.dateButton}
          onPress={() => setShowStartDatePicker(!showStartDatePicker)}
          disabled={isLoading}
        >
          <Text style={styles.dateButtonText}>{formatDate(startDate)}</Text>
        </TouchableOpacity>
        {showStartDatePicker && (
          <View style={styles.datePickerOptions}>
            <TouchableOpacity
              style={styles.dateOption}
              onPress={() => handleStartDateChange(0)}
            >
              <Text>Today</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.dateOption}
              onPress={() => handleStartDateChange(7)}
            >
              <Text>In 1 week</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.dateOption}
              onPress={() => handleStartDateChange(14)}
            >
              <Text>In 2 weeks</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.dateOption}
              onPress={() => handleStartDateChange(30)}
            >
              <Text>In 1 month</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* End Date Picker */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>End Date</Text>
        <TouchableOpacity
          style={styles.dateButton}
          onPress={() => setShowEndDatePicker(!showEndDatePicker)}
          disabled={isLoading}
        >
          <Text style={styles.dateButtonText}>{formatDate(endDate)}</Text>
        </TouchableOpacity>
        {showEndDatePicker && (
          <View style={styles.datePickerOptions}>
            <TouchableOpacity
              style={styles.dateOption}
              onPress={() => handleEndDateChange(7)}
            >
              <Text>In 1 week</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.dateOption}
              onPress={() => handleEndDateChange(14)}
            >
              <Text>In 2 weeks</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.dateOption}
              onPress={() => handleEndDateChange(30)}
            >
              <Text>In 1 month</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.dateOption}
              onPress={() => handleEndDateChange(60)}
            >
              <Text>In 2 months</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Error Message */}
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {/* Submit Button */}
      <TouchableOpacity
        style={[styles.submitButton, isLoading && styles.submitButtonDisabled]}
        onPress={handleSubmit}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.submitButtonText}>Analyze Health Risks</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#555',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  dateButton: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#f9f9f9',
  },
  dateButtonText: {
    fontSize: 16,
    color: '#333',
  },
  datePickerOptions: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  dateOption: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  errorContainer: {
    backgroundColor: '#fee',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  errorText: {
    color: '#c33',
    fontSize: 14,
  },
  submitButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  submitButtonDisabled: {
    backgroundColor: '#ccc',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

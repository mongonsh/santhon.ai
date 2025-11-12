import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { HomeScreen } from './HomeScreen';
import { AnalysisScreen } from './AnalysisScreen';
import { RecommendationsScreen } from './RecommendationsScreen';

export type WellnessStackParamList = {
  TravelAssistant: undefined;
  Analysis: undefined;
  Recommendations: undefined;
};

const Stack = createStackNavigator<WellnessStackParamList>();

export const WellnessScreen: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#007AFF',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Stack.Screen
        name="TravelAssistant"
        options={{
          title: 'Travel Health Assistant',
        }}
      >
        {({ navigation }) => (
          <HomeScreen onTripSubmit={() => navigation.navigate('Analysis')} />
        )}
      </Stack.Screen>

      <Stack.Screen
        name="Analysis"
        options={{
          title: 'Health Analysis',
        }}
      >
        {({ navigation }) => (
          <AnalysisScreen
            onViewRecommendations={() => navigation.navigate('Recommendations')}
          />
        )}
      </Stack.Screen>

      <Stack.Screen
        name="Recommendations"
        options={{
          title: 'Product Recommendations',
        }}
        component={RecommendationsScreen}
      />
    </Stack.Navigator>
  );
};

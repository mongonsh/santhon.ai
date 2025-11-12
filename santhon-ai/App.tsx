import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { 
  MainHomeScreen, 
  WellnessScreen, 
  CommunityScreen, 
  ChatScreen, 
  ExploreScreen 
} from './src/screens';

export type RootTabParamList = {
  Home: undefined;
  Wellness: undefined;
  Community: undefined;
  Chat: undefined;
  Explore: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#007AFF',
          tabBarInactiveTintColor: '#8E8E93',
          tabBarStyle: {
            backgroundColor: '#fff',
            borderTopWidth: 1,
            borderTopColor: '#E5E5EA',
            paddingBottom: 5,
            paddingTop: 5,
            height: 60,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '500',
          },
          headerShown: false,
        }}
      >
        <Tab.Screen
          name="Home"
          component={MainHomeScreen}
          options={{
            tabBarIcon: () => <TabIcon icon="🏠" />,
          }}
        />
        <Tab.Screen
          name="Wellness"
          component={WellnessScreen}
          options={{
            tabBarIcon: () => <TabIcon icon="💚" />,
          }}
        />
        <Tab.Screen
          name="Community"
          component={CommunityScreen}
          options={{
            tabBarIcon: () => <TabIcon icon="👥" />,
          }}
        />
        <Tab.Screen
          name="Chat"
          component={ChatScreen}
          options={{
            tabBarIcon: () => <TabIcon icon="💬" />,
          }}
        />
        <Tab.Screen
          name="Explore"
          component={ExploreScreen}
          options={{
            tabBarIcon: () => <TabIcon icon="🔍" />,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

// Simple icon component using emoji
const TabIcon: React.FC<{ icon: string }> = ({ icon }) => {
  return <Text style={{ fontSize: 24 }}>{icon}</Text>;
};

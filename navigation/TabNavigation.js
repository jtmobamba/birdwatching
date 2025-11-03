import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { enableScreens } from 'react-native-screens';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import HomeScreen from '../components/HomeScreen';
import HistoryScreen from '../components/HistoryScreen';
import SightingsScreen from '../components/SightingsScreen';

const Tab = createBottomTabNavigator();
enableScreens();

const TabNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          if (route.name === 'Home') {
            return <MaterialCommunityIcons name="home-roof" size={size} color={color} />;
          } else if (route.name === 'History') {
            return <MaterialCommunityIcons name="history" size={size} color={color} />;
          } else if (route.name === 'New Sightings') {
            return <MaterialCommunityIcons name="binoculars" size={size} color={color} />;
          }
        },
        headerShown: false,
        tabBarActiveTintColor: 'black',
        tabBarInactiveTintColor: 'black',
        tabBarStyle: {
          height: 80,
          backgroundColor: '#fefce8',
          position: 'absolute',
          bottom: 10,
          left: 20,
          right: 20,
          borderRadius: 40,
          borderTopWidth: 0,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 5 },
          shadowOpacity: 0.5,
          shadowRadius: 5,
          elevation: 5,
        },
        tabBarItemStyle: {
          paddingVertical: 10,
          margin: 10,
          borderRadius: 40,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="New Sightings" component={SightingsScreen} />
    </Tab.Navigator>
  );
};

export default TabNavigation;
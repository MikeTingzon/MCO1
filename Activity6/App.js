import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AppProvider } from './AppContext';
import HomeTab from './HomeTab';
import ProfileTab from './ProfileTab';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    // The Provider wraps the navigation so every screen can access the state
    <AppProvider>
      <NavigationContainer>
        <Tab.Navigator>
          <Tab.Screen name="Home" component={HomeTab} />
          <Tab.Screen name="Profile" component={ProfileTab} />
        </Tab.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}

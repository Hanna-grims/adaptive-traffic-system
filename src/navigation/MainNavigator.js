/**
 * Main app tabs — shown after successful login.
 * More tabs (Dashboard, Analytics, etc.) will be added in later phases.
 */

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { theme } from '../constants';
import DashboardScreen from '../screens/Dashboard/DashboardScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';

const Tab = createBottomTabNavigator();

function TabIcon({ label, focused }) {
const icons = {
  Dashboard: '🚦',
  Profile: '👤',
};

  return (
    <Text style={{ fontSize: focused ? 20 : 18, opacity: focused ? 1 : 0.6 }}>
      {icons[label] ?? '•'}
    </Text>
  );
}

export default function MainNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.mediumGray,
        tabBarStyle: {
          backgroundColor: theme.colors.white,
          borderTopColor: theme.colors.lightGray,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        tabBarIcon: ({ focused }) => <TabIcon label={route.name} focused={focused} />,
      })}
    >
  <Tab.Screen
  name="Dashboard"
  component={DashboardScreen}
  options={{ tabBarLabel: 'Dashboard' }}
/>  
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  );
}

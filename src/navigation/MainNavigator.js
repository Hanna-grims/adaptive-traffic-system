/**
 * Main app navigation — a slide-out drawer that mirrors the desktop sidebar.
 * Shown after successful login.
 */

import { createDrawerNavigator } from '@react-navigation/drawer';
import { useWindowDimensions } from 'react-native';
import { theme } from '../constants';
import AboutScreen from '../screens/About/AboutScreen';
import DashboardScreen from '../screens/Dashboard/DashboardScreen';
import DetectionLogsScreen from '../screens/Logs/DetectionLogsScreen';
import MonitorScreen from '../screens/Monitor/MonitorScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import RecordingsScreen from '../screens/Recordings/RecordingsScreen';
import SettingsScreen from '../screens/Settings/SettingsScreen';
import DrawerContent from './DrawerContent';

const Drawer = createDrawerNavigator();

export default function MainNavigator() {
  const { width } = useWindowDimensions();
  const isLargeScreen = width >= 900;

  return (
    <Drawer.Navigator
      drawerContent={(props) => <DrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerType: isLargeScreen ? 'permanent' : 'front',
        drawerStyle: {
          width: 260,
          backgroundColor: theme.colors.surface,
          borderRightColor: theme.colors.border,
          borderRightWidth: 1,
        },
        sceneStyle: { backgroundColor: theme.colors.background },
        overlayColor: 'rgba(15, 15, 15, 0.35)',
      }}
    >
      <Drawer.Screen name="Dashboard" component={DashboardScreen} />
      <Drawer.Screen
        name="TrafficLightA"
        component={MonitorScreen}
        initialParams={{ id: 'A' }}
      />
      <Drawer.Screen
        name="TrafficLightB"
        component={MonitorScreen}
        initialParams={{ id: 'B' }}
      />
      <Drawer.Screen name="DetectionLogs" component={DetectionLogsScreen} />
      <Drawer.Screen name="Recordings" component={RecordingsScreen} />
      <Drawer.Screen name="Settings" component={SettingsScreen} />
      <Drawer.Screen name="About" component={AboutScreen} />
      <Drawer.Screen name="Profile" component={ProfileScreen} />
    </Drawer.Navigator>
  );
}

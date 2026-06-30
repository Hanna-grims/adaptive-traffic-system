/**
 * Dashboard Screen
 * Main monitoring dashboard after successful login.
 * Displays:
 * - Header
 * - Live Camera Feed
 * - Traffic Light Status
 * - (More cards will be added in the next phases)
 */

import { useEffect, useState } from 'react';

import {
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import PremiumHeader from '../../components/dashboard/PremiumHeader';
import CameraFeedCard from '../../components/dashboard/CameraFeedCard';
import TrafficStatusCard from '../../components/dashboard/TrafficStatusCard';
import VehicleSummaryCard from '../../components/dashboard/VehicleSummaryCard';

import { theme } from '../../constants';
import { globalStyles } from '../../styles/global';

import { useAuth } from '../../context/AuthContext';

export default function DashboardScreen() {

  const { profile } = useAuth();

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);

  }, []);

  return (
    <SafeAreaView style={globalStyles.screen}>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >

            <PremiumHeader
        userName={profile?.name ?? "Operator"}
        />

        {/* Live Camera Feed */}
        <CameraFeedCard />

        {/* Traffic Light Status */}
        <View style={styles.row}>

          <TrafficStatusCard
            title="Traffic Light A"
            color="GREEN"
            countdown={18}
          />

          <TrafficStatusCard
            title="Traffic Light B"
            color="RED"
            countdown={32}
          />

        </View>

        <VehicleSummaryCard
            cars={18}
            motorcycles={9}
            buses={2}
            trucks={1}
            />

      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    padding: theme.spacing.md,
    paddingBottom: theme.spacing.xxl,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },

});
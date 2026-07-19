/**
 * Dashboard — "Live Traffic Overview".
 * Overview stats + a card per traffic light that opens its monitoring view.
 */

import { Feather, Ionicons } from '@expo/vector-icons';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import OverviewStatCard from '../../components/dashboard/OverviewStatCard';
import TrafficLightCard from '../../components/dashboard/TrafficLightCard';
import PageHeading from '../../components/PageHeading';
import ScreenLayout from '../../components/ScreenLayout';
import { theme } from '../../constants';
import { trafficLights } from '../../data/trafficLights';

export default function DashboardScreen({ navigation }) {
  const { width } = useWindowDimensions();
  const twoColumns = width >= 760;

  const activeSignals = trafficLights.filter((l) => l.online).length;
  const camerasOnline = trafficLights.filter((l) => l.cameraOnline).length;

  return (
    <ScreenLayout subtitle="Operator Dashboard">
      <PageHeading
        eyebrow="Operator Dashboard"
        title="Live Traffic Overview"
        description="Select a traffic light to open its live monitoring view."
      />

      <View style={[styles.statsRow, !twoColumns && styles.statsColumn]}>
        <OverviewStatCard
          icon={<Feather name="activity" size={20} color={theme.colors.primary} />}
          label="Active Signals"
          value={`${activeSignals} / ${trafficLights.length}`}
        />
        <OverviewStatCard
          icon={<Ionicons name="videocam-outline" size={20} color={theme.colors.primary} />}
          label="Cameras Online"
          value={`${camerasOnline}`}
        />
        <OverviewStatCard
          icon={<Ionicons name="timer-outline" size={20} color={theme.colors.primary} />}
          label="Avg. Wait"
          value="0s"
        />
      </View>

      <View style={[styles.cardsRow, !twoColumns && styles.cardsColumn]}>
        {trafficLights.map((light) => (
          <TrafficLightCard
            key={light.id}
            light={light}
            onMonitor={() => navigation.navigate(`TrafficLight${light.id}`)}
          />
        ))}
      </View>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  statsRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  statsColumn: {
    flexDirection: 'column',
  },
  cardsRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    alignItems: 'flex-start',
  },
  cardsColumn: {
    flexDirection: 'column',
  },
});

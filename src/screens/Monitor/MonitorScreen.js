/**
 * Monitor — live monitoring view for a single traffic light.
 * Opened from the dashboard "Monitor" button or the drawer.
 */

import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Card from '../../components/Card';
import PageHeading from '../../components/PageHeading';
import ScreenLayout from '../../components/ScreenLayout';
import { theme } from '../../constants';
import { getTrafficLight } from '../../data/trafficLights';

const VEHICLE_ROWS = [
  { key: 'cars', label: 'Cars', icon: 'car-outline' },
  { key: 'motorcycles', label: 'Motorcycles', icon: 'motorbike' },
  { key: 'buses', label: 'Buses', icon: 'bus' },
  { key: 'trucks', label: 'Trucks', icon: 'truck-outline' },
];

export default function MonitorScreen({ route }) {
  const { width } = useWindowDimensions();
  const twoColumns = width >= 760;

  const id = route?.params?.id ?? 'A';
  const light = getTrafficLight(id);

  if (!light) {
    return (
      <ScreenLayout subtitle="Live Monitoring">
        <PageHeading eyebrow="Live Monitoring" title="Signal not found" />
      </ScreenLayout>
    );
  }

  const isGo = light.signal === 'GO';

  return (
    <ScreenLayout subtitle={`Monitoring · ${light.name}`}>
      <PageHeading
        eyebrow="Live Monitoring"
        title={light.name}
        description={light.intersection}
      />

      <Card style={styles.feedCard}>
        <View style={styles.feed}>
          <View style={styles.liveTag}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>LIVE</Text>
          </View>
          <View style={styles.feedCenter}>
            <MaterialCommunityIcons
              name="camera-off-outline"
              size={44}
              color={theme.colors.mediumGray}
            />
            <Text style={styles.feedText}>Camera offline</Text>
            <Text style={styles.feedHint}>Connect the camera in Settings</Text>
          </View>
        </View>
      </Card>

      <View style={[styles.row, !twoColumns && styles.column]}>
        <Card style={styles.col}>
          <Text style={styles.cardTitle}>Current Signal</Text>
          <View style={styles.signalRow}>
            <View
              style={[
                styles.bigLamp,
                { backgroundColor: isGo ? theme.colors.green : theme.colors.red },
              ]}
            />
            <View>
              <Text
                style={[
                  styles.signalValue,
                  { color: isGo ? theme.colors.success : theme.colors.danger },
                ]}
              >
                {isGo ? 'GO' : 'STOP'}
              </Text>
              <Text style={styles.muted}>
                {light.online ? 'Signal live' : 'Awaiting controller'}
              </Text>
            </View>
          </View>

          <View style={styles.metaRow}>
            <Ionicons name="time-outline" size={16} color={theme.colors.textSecondary} />
            <Text style={styles.muted}>Last seen: {light.lastSeen}</Text>
          </View>
        </Card>

        <Card style={styles.col}>
          <Text style={styles.cardTitle}>Vehicle Detection · Today</Text>
          {VEHICLE_ROWS.map((row) => (
            <View key={row.key} style={styles.vehicleRow}>
              <View style={styles.vehicleLeft}>
                <MaterialCommunityIcons
                  name={row.icon}
                  size={20}
                  color={theme.colors.textSecondary}
                />
                <Text style={styles.vehicleLabel}>{row.label}</Text>
              </View>
              <Text style={styles.vehicleValue}>0</Text>
            </View>
          ))}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{light.vehiclesToday}</Text>
          </View>
        </Card>
      </View>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  feedCard: {
    padding: theme.spacing.sm,
    marginBottom: theme.spacing.lg,
  },
  feed: {
    height: 240,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.lightGray,
    borderWidth: 1,
    borderColor: theme.colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  liveTag: {
    position: 'absolute',
    top: theme.spacing.sm,
    left: theme.spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.mediumGray,
  },
  liveText: {
    fontSize: theme.fontSize.xs,
    fontWeight: '700',
    color: theme.colors.textSecondary,
    letterSpacing: 0.5,
  },
  feedCenter: {
    alignItems: 'center',
  },
  feedText: {
    marginTop: theme.spacing.sm,
    fontSize: theme.fontSize.md,
    fontWeight: '600',
    color: theme.colors.textSecondary,
  },
  feedHint: {
    marginTop: 4,
    fontSize: theme.fontSize.xs,
    color: theme.colors.textMuted,
  },
  row: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    alignItems: 'flex-start',
  },
  column: {
    flexDirection: 'column',
  },
  col: {
    flex: 1,
  },
  cardTitle: {
    fontSize: theme.fontSize.md,
    fontWeight: '700',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
  },
  signalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  bigLamp: {
    width: 56,
    height: 56,
    borderRadius: theme.borderRadius.full,
  },
  signalValue: {
    fontSize: theme.fontSize.xxl,
    fontWeight: '800',
  },
  muted: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
  },
  metaRow: {
    marginTop: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  vehicleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  vehicleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  vehicleLabel: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textPrimary,
  },
  vehicleValue: {
    fontSize: theme.fontSize.md,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: theme.spacing.md,
  },
  totalLabel: {
    fontSize: theme.fontSize.md,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  totalValue: {
    fontSize: theme.fontSize.lg,
    fontWeight: '800',
    color: theme.colors.primary,
  },
});

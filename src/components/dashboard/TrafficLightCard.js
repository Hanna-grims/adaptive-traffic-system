/**
 * Large per-signal card used on the dashboard.
 * Shows status badge, camera feed placeholder, current signal, and a
 * button that opens the live monitoring view.
 */

import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '../../constants';
import Card from '../Card';

function StatusBadge({ online }) {
  return (
    <View style={[styles.badge, online ? styles.badgeOnline : styles.badgeOffline]}>
      <Ionicons
        name={online ? 'wifi' : 'cloud-offline-outline'}
        size={12}
        color={online ? theme.colors.success : theme.colors.danger}
      />
      <Text style={[styles.badgeText, { color: online ? theme.colors.success : theme.colors.danger }]}>
        {online ? 'Online' : 'Offline'}
      </Text>
    </View>
  );
}

function SignalLamps({ signal }) {
  const isGo = signal === 'GO';
  return (
    <View style={styles.lamps}>
      <View
        style={[
          styles.lamp,
          { backgroundColor: isGo ? theme.colors.green : theme.colors.track },
        ]}
      />
      <View
        style={[
          styles.lamp,
          { backgroundColor: !isGo ? theme.colors.red : theme.colors.track },
        ]}
      />
    </View>
  );
}

export default function TrafficLightCard({ light, onMonitor }) {
  const isGo = light.signal === 'GO';

  return (
    <Card style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>{light.name}</Text>
        <StatusBadge online={light.online} />
      </View>

      <Text style={styles.intersection}>{light.intersection}</Text>
      <Text style={styles.lastSeen}>Last seen: {light.lastSeen}</Text>

      <View style={styles.feed}>
        <View style={styles.liveTag}>
          <View
            style={[
              styles.liveDot,
              { backgroundColor: light.cameraOnline ? theme.colors.online : theme.colors.mediumGray },
            ]}
          />
          <Text style={styles.liveText}>LIVE</Text>
        </View>

        <View style={styles.feedCenter}>
          <MaterialCommunityIcons
            name="camera-off-outline"
            size={34}
            color={theme.colors.mediumGray}
          />
          <Text style={styles.feedText}>Camera offline</Text>
          <Text style={styles.feedHint}>SET IT IN SETTINGS</Text>
        </View>
      </View>

      <View style={styles.signalBox}>
        <View style={styles.signalTextWrap}>
          <Text style={styles.signalLabel}>Current Signal</Text>
          <Text
            style={[
              styles.signalValue,
              { color: isGo ? theme.colors.success : theme.colors.danger },
            ]}
          >
            {isGo ? 'GO' : 'STOP'}
          </Text>
          <Text style={styles.vehicles}>Today: {light.vehiclesToday} vehicles</Text>
        </View>
        <SignalLamps signal={light.signal} />
      </View>

      <Pressable
        onPress={onMonitor}
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        accessibilityRole="button"
      >
        <Text style={styles.buttonText}>Monitor {light.name}</Text>
        <Ionicons name="arrow-forward" size={18} color={theme.colors.white} />
      </Pressable>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: theme.spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: theme.fontSize.lg,
    fontWeight: '800',
    color: theme.colors.textPrimary,
    flex: 1,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.full,
  },
  badgeOffline: {
    backgroundColor: theme.colors.dangerSoft,
  },
  badgeOnline: {
    backgroundColor: theme.colors.successSoft,
  },
  badgeText: {
    fontSize: theme.fontSize.xs,
    fontWeight: '700',
  },
  intersection: {
    marginTop: theme.spacing.sm,
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
  },
  lastSeen: {
    marginTop: 2,
    fontSize: theme.fontSize.xs,
    color: theme.colors.textMuted,
  },
  feed: {
    marginTop: theme.spacing.md,
    height: 190,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.lightGray,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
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
    fontSize: theme.fontSize.sm,
    fontWeight: '600',
    color: theme.colors.textSecondary,
  },
  feedHint: {
    marginTop: 4,
    fontSize: theme.fontSize.xs,
    fontWeight: '700',
    color: theme.colors.textMuted,
    letterSpacing: 1,
  },
  signalBox: {
    marginTop: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  signalTextWrap: {
    flex: 1,
  },
  signalLabel: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
    fontWeight: '600',
  },
  signalValue: {
    marginTop: 2,
    fontSize: theme.fontSize.xl,
    fontWeight: '800',
  },
  vehicles: {
    marginTop: 2,
    fontSize: theme.fontSize.xs,
    color: theme.colors.textMuted,
  },
  lamps: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  lamp: {
    width: 26,
    height: 26,
    borderRadius: theme.borderRadius.full,
  },
  button: {
    marginTop: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
    minHeight: 46,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.primary,
  },
  buttonPressed: {
    backgroundColor: theme.colors.primaryDark,
  },
  buttonText: {
    fontSize: theme.fontSize.md,
    fontWeight: '700',
    color: theme.colors.white,
  },
});

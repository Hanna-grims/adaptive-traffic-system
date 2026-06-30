/**
 * Dashboard Header
 * Displays the application title,
 * current logged-in user,
 * system status,
 * and the current date & time.
 */

import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../../constants';
import { formatDateTime } from '../../utils/formatDate';

export default function DashboardHeader({
  userName = 'Traffic Personnel',
  currentTime = new Date(),
  systemOnline = true,
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Adaptive Traffic Monitoring System
      </Text>

      <Text style={styles.subtitle}>
        Welcome, {userName}
      </Text>

      <View style={styles.statusRow}>
        <View
          style={[
            styles.statusDot,
            {
              backgroundColor: systemOnline
                ? theme.colors.success
                : theme.colors.danger,
            },
          ]}
        />

        <Text style={styles.statusText}>
          {systemOnline ? 'System Online' : 'System Offline'}
        </Text>
      </View>

      <Text style={styles.time}>
        Last Updated
      </Text>

      <Text style={styles.date}>
        {formatDateTime(currentTime)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },

  title: {
    fontSize: 24,
    fontWeight: '800',
    color: theme.colors.textPrimary,
  },

  subtitle: {
    marginTop: 6,
    fontSize: 16,
    color: theme.colors.textSecondary,
  },

  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
  },

  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 20,
    marginRight: 8,
  },

  statusText: {
    fontSize: 15,
    fontWeight: '600',
    color: theme.colors.textPrimary,
  },

  time: {
    marginTop: 15,
    fontSize: 13,
    color: theme.colors.textSecondary,
  },

  date: {
    fontSize: 15,
    fontWeight: '600',
    color: theme.colors.textPrimary,
  },
});
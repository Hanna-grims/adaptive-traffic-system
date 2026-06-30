/**
 * Temporary home screen after login.
 * Will be replaced by the Dashboard module in Phase 3.
 */

import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card } from '../../components';
import { theme } from '../../constants';
import { useAuth } from '../../context/AuthContext';
import { checkSupabaseConnection } from '../../services/supabase';
import { globalStyles } from '../../styles/global';
import { formatDateTime } from '../../utils/formatDate';

export default function HomeScreen() {
  const { profile } = useAuth();
  const [now, setNow] = useState(new Date());
  const [dbStatus, setDbStatus] = useState({ loading: true, ok: null, error: null });

  useEffect(() => {
    const clock = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(clock);
  }, []);

  async function testConnection() {
    setDbStatus({ loading: true, ok: null, error: null });
    const result = await checkSupabaseConnection();
    setDbStatus({ loading: false, ...result });
  }

  useEffect(() => {
    testConnection();
  }, []);

  const statusColor =
    dbStatus.loading
      ? theme.colors.warning
      : dbStatus.ok
        ? theme.colors.success
        : theme.colors.danger;

  const statusLabel = dbStatus.loading
    ? 'Checking...'
    : dbStatus.ok
      ? 'Connected'
      : 'Not connected';

  return (
    <SafeAreaView style={globalStyles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Adaptive Traffic System</Text>
        <Text style={styles.subtitle}>
          Welcome, {profile?.name ?? 'Traffic Personnel'} — Phase 2 auth is active.
        </Text>

        <Card style={styles.card}>
          <Text style={globalStyles.sectionTitle}>Current Date & Time</Text>
          <Text style={styles.clock}>{formatDateTime(now)}</Text>
        </Card>

        <Card style={styles.card}>
          <Text style={globalStyles.sectionTitle}>Supabase Connection</Text>
          <View style={styles.statusRow}>
            <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
            <Text style={styles.statusText}>{statusLabel}</Text>
          </View>
          {dbStatus.error ? (
            <Text style={styles.errorText}>{dbStatus.error}</Text>
          ) : null}
          <Button
            title="Test Connection"
            variant="secondary"
            loading={dbStatus.loading}
            onPress={testConnection}
            style={styles.button}
          />
        </Card>

        <Card style={styles.card}>
          <Text style={globalStyles.sectionTitle}>Traffic Signal Preview</Text>
          <View style={styles.signalRow}>
            <View style={[styles.signal, { backgroundColor: theme.colors.red }]} />
            <View style={[styles.signal, { backgroundColor: theme.colors.yellow }]} />
            <View style={[styles.signal, { backgroundColor: theme.colors.green }]} />
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: theme.spacing.md,
    paddingBottom: theme.spacing.xxl,
  },
  title: {
    fontSize: theme.fontSize.xxl,
    fontWeight: '800',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.lg,
  },
  card: {
    marginBottom: theme.spacing.md,
  },
  clock: {
    fontSize: theme.fontSize.lg,
    fontWeight: '600',
    color: theme.colors.textPrimary,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: theme.borderRadius.full,
    marginRight: theme.spacing.sm,
  },
  statusText: {
    fontSize: theme.fontSize.md,
    fontWeight: '600',
    color: theme.colors.textPrimary,
  },
  errorText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.danger,
    marginBottom: theme.spacing.sm,
  },
  button: {
    marginTop: theme.spacing.sm,
  },
  signalRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: theme.spacing.md,
  },
  signal: {
    width: 48,
    height: 48,
    borderRadius: theme.borderRadius.full,
  },
});

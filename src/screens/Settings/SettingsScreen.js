/**
 * Settings — camera setup, preferences, and account actions.
 */

import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import Card from '../../components/Card';
import PageHeading from '../../components/PageHeading';
import ScreenLayout from '../../components/ScreenLayout';
import { theme } from '../../constants';
import { useAuth } from '../../context/AuthContext';

function SectionTitle({ children }) {
  return <Text style={styles.sectionTitle}>{children}</Text>;
}

function Row({ icon, label, value, onPress, danger, right, isLast }) {
  const Wrapper = onPress ? Pressable : View;
  return (
    <Wrapper
      onPress={onPress}
      style={[styles.row, !isLast && styles.rowBorder]}
      accessibilityRole={onPress ? 'button' : undefined}
    >
      <View style={styles.rowLeft}>
        <View style={[styles.rowIcon, danger && styles.rowIconDanger]}>{icon}</View>
        <View>
          <Text style={[styles.rowLabel, danger && styles.rowLabelDanger]}>{label}</Text>
          {value ? <Text style={styles.rowValue}>{value}</Text> : null}
        </View>
      </View>
      {right ??
        (onPress ? (
          <Ionicons name="chevron-forward" size={18} color={theme.colors.textMuted} />
        ) : null)}
    </Wrapper>
  );
}

export default function SettingsScreen({ navigation }) {
  const { signOut } = useAuth();
  const [notifications, setNotifications] = useState(true);
  const [soundAlerts, setSoundAlerts] = useState(false);

  function handleLogout() {
    Alert.alert('Log out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: () => signOut() },
    ]);
  }

  const switchTrack = { false: theme.colors.track, true: theme.colors.primary };

  return (
    <ScreenLayout subtitle="Settings">
      <PageHeading
        eyebrow="Configuration"
        title="Settings"
        description="Configure cameras, alerts, and your account."
      />

      <SectionTitle>Cameras</SectionTitle>
      <Card style={styles.card}>
        <Row
          icon={<MaterialCommunityIcons name="cctv" size={18} color={theme.colors.primary} />}
          label="Traffic Light A Camera"
          value="Not configured"
          onPress={() => navigation.navigate('TrafficLightA')}
        />
        <Row
          icon={<MaterialCommunityIcons name="cctv" size={18} color={theme.colors.primary} />}
          label="Traffic Light B Camera"
          value="Not configured"
          onPress={() => navigation.navigate('TrafficLightB')}
          isLast
        />
      </Card>

      <SectionTitle>Preferences</SectionTitle>
      <Card style={styles.card}>
        <Row
          icon={<Ionicons name="notifications-outline" size={18} color={theme.colors.primary} />}
          label="Push notifications"
          right={
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={switchTrack}
              thumbColor={theme.colors.white}
            />
          }
        />
        <Row
          icon={<Ionicons name="volume-high-outline" size={18} color={theme.colors.primary} />}
          label="Sound alerts"
          right={
            <Switch
              value={soundAlerts}
              onValueChange={setSoundAlerts}
              trackColor={switchTrack}
              thumbColor={theme.colors.white}
            />
          }
          isLast
        />
      </Card>

      <SectionTitle>Account</SectionTitle>
      <Card style={styles.card}>
        <Row
          icon={<Ionicons name="person-outline" size={18} color={theme.colors.primary} />}
          label="Profile"
          onPress={() => navigation.navigate('Profile')}
        />
        <Row
          icon={<Ionicons name="log-out-outline" size={18} color={theme.colors.danger} />}
          label="Log out"
          onPress={handleLogout}
          danger
          isLast
        />
      </Card>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: theme.fontSize.xs,
    fontWeight: '700',
    color: theme.colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: theme.spacing.sm,
  },
  card: {
    padding: 0,
    marginBottom: theme.spacing.lg,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    flex: 1,
  },
  rowIcon: {
    width: 34,
    height: 34,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowIconDanger: {
    backgroundColor: theme.colors.dangerSoft,
  },
  rowLabel: {
    fontSize: theme.fontSize.md,
    fontWeight: '600',
    color: theme.colors.textPrimary,
  },
  rowLabelDanger: {
    color: theme.colors.danger,
  },
  rowValue: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
});

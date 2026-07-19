/**
 * About — system information and credits.
 */

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import Card from '../../components/Card';
import PageHeading from '../../components/PageHeading';
import ScreenLayout from '../../components/ScreenLayout';
import { theme } from '../../constants';

const FEATURES = [
  {
    icon: 'camera-outline',
    title: 'Live camera feeds',
    text: 'Monitor each intersection in real time from Raspberry Pi cameras.',
  },
  {
    icon: 'car-multiple',
    title: 'Vehicle detection',
    text: 'Automatic counting and classification of passing vehicles.',
  },
  {
    icon: 'traffic-light',
    title: 'Adaptive signals',
    text: 'Signal timing that responds to real-time traffic density.',
  },
];

export default function AboutScreen() {
  return (
    <ScreenLayout subtitle="About">
      <PageHeading eyebrow="Information" title="About" />

      <Card style={styles.hero}>
        <View style={styles.logo}>
          <MaterialCommunityIcons
            name="traffic-light"
            size={30}
            color={theme.colors.white}
          />
        </View>
        <Text style={styles.appName}>ATMSCS</Text>
        <Text style={styles.appFull}>
          VC-Lane Traffic Monitoring & Signal Control System
        </Text>
        <View style={styles.versionPill}>
          <Text style={styles.versionText}>Version 1.0.0</Text>
        </View>
      </Card>

      {FEATURES.map((f) => (
        <Card key={f.title} style={styles.featureCard}>
          <View style={styles.featureIcon}>
            <MaterialCommunityIcons name={f.icon} size={20} color={theme.colors.primary} />
          </View>
          <View style={styles.featureText}>
            <Text style={styles.featureTitle}>{f.title}</Text>
            <Text style={styles.featureBody}>{f.text}</Text>
          </View>
        </Card>
      ))}

      <Text style={styles.footer}>
        Built for adaptive traffic management · Brgy. Tabi
      </Text>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    paddingVertical: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.md,
  },
  appName: {
    fontSize: theme.fontSize.xl,
    fontWeight: '800',
    color: theme.colors.textPrimary,
  },
  appFull: {
    marginTop: theme.spacing.xs,
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  versionPill: {
    marginTop: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.primarySoft,
  },
  versionText: {
    fontSize: theme.fontSize.xs,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontSize: theme.fontSize.md,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  featureBody: {
    marginTop: 2,
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    lineHeight: 20,
  },
  footer: {
    marginTop: theme.spacing.md,
    textAlign: 'center',
    fontSize: theme.fontSize.xs,
    color: theme.colors.textMuted,
  },
});

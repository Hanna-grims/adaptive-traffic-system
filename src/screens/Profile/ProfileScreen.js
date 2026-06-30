/**
 * Profile Screen — shows user info and provides logout.
 */

import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card } from '../../components';
import { theme } from '../../constants';
import { useAuth } from '../../context/AuthContext';
import { globalStyles } from '../../styles/global';

function ProfileField({ label, value }) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Text style={styles.fieldValue}>{value || '—'}</Text>
    </View>
  );
}

function formatRole(role) {
  if (!role) return '—';
  return role.charAt(0).toUpperCase() + role.slice(1);
}

export default function ProfileScreen() {
  const { user, profile, signOut, authLoading } = useAuth();

  const displayName = profile?.name ?? user?.user_metadata?.name ?? 'Traffic Personnel';
  const displayEmail = profile?.email ?? user?.email ?? '';
  const displayRole = formatRole(profile?.role);

  async function handleLogout() {
    Alert.alert('Logout', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          const { error } = await signOut();
          if (error) {
            Alert.alert('Logout Failed', error.message);
          }
        },
      },
    ]);
  }

  return (
    <SafeAreaView style={globalStyles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.subtitle}>Your account information</Text>

        <Card style={styles.card}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {displayName.charAt(0).toUpperCase()}
            </Text>
          </View>

          <ProfileField label="Name" value={displayName} />
          <ProfileField label="Email" value={displayEmail} />
          <ProfileField label="Role" value={displayRole} />
        </Card>

        <Button
          title="Logout"
          variant="danger"
          onPress={handleLogout}
          loading={authLoading}
        />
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
  },
  subtitle: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.lg,
    marginTop: theme.spacing.xs,
  },
  card: {
    marginBottom: theme.spacing.lg,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: theme.spacing.lg,
  },
  avatarText: {
    fontSize: theme.fontSize.xxl,
    fontWeight: '700',
    color: theme.colors.textOnDark,
  },
  field: {
    marginBottom: theme.spacing.md,
  },
  fieldLabel: {
    fontSize: theme.fontSize.xs,
    fontWeight: '600',
    color: theme.colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: theme.spacing.xs,
  },
  fieldValue: {
    fontSize: theme.fontSize.lg,
    fontWeight: '600',
    color: theme.colors.textPrimary,
  },
});

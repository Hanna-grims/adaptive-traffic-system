/**
 * Custom sidebar for the navigation drawer.
 * Mirrors the desktop sidebar: brand header, grouped nav items, and a
 * footer with the signed-in operator + logout.
 */

import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '../constants';
import { useAuth } from '../context/AuthContext';

const NAV_ITEMS = [
  { route: 'Dashboard', label: 'Dashboard', icon: 'view-dashboard-outline' },
  { route: 'TrafficLightA', label: 'Traffic Light A', icon: 'traffic-light' },
  { route: 'TrafficLightB', label: 'Traffic Light B', icon: 'traffic-light' },
  { route: 'DetectionLogs', label: 'Detection Logs', icon: 'format-list-bulleted' },
  { route: 'Recordings', label: 'Recordings', icon: 'video-outline' },
  { route: 'Settings', label: 'Settings', icon: 'cog-outline' },
  { route: 'About', label: 'About', icon: 'information-outline' },
];

function NavItem({ item, active, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.navItem, active && styles.navItemActive]}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
    >
      <MaterialCommunityIcons
        name={item.icon}
        size={20}
        color={active ? theme.colors.primary : theme.colors.textSecondary}
      />
      <Text style={[styles.navLabel, active && styles.navLabelActive]}>
        {item.label}
      </Text>
    </Pressable>
  );
}

export default function DrawerContent(props) {
  const { state, navigation } = props;
  const { profile, user, signOut } = useAuth();

  const currentRoute = state.routeNames[state.index];
  const displayName = profile?.name ?? user?.user_metadata?.name ?? 'Operator';
  const displayEmail = profile?.email ?? user?.email ?? 'Traffic Control';

  function handleLogout() {
    Alert.alert('Log out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log out',
        style: 'destructive',
        onPress: () => signOut(),
      },
    ]);
  }

  return (
    <View style={styles.wrapper}>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.brand}>
          <View style={styles.logo}>
            <MaterialCommunityIcons
              name="traffic-light"
              size={22}
              color={theme.colors.white}
            />
          </View>
          <View>
            <Text style={styles.brandTitle}>ATMSCS</Text>
            <Text style={styles.brandSubtitle}>Traffic Control</Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>Navigation</Text>

        <View style={styles.navList}>
          {NAV_ITEMS.map((item) => (
            <NavItem
              key={item.route}
              item={item}
              active={currentRoute === item.route}
              onPress={() => navigation.navigate(item.route)}
            />
          ))}
        </View>
      </DrawerContentScrollView>

      <View style={styles.footer}>
        <Pressable
          style={styles.userRow}
          onPress={() => navigation.navigate('Profile')}
          accessibilityRole="button"
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {displayName.charAt(0).toUpperCase()}
            </Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName} numberOfLines={1}>
              {displayName}
            </Text>
            <Text style={styles.userEmail} numberOfLines={1}>
              {displayEmail}
            </Text>
          </View>
        </Pressable>

        <Pressable
          onPress={handleLogout}
          style={styles.logoutButton}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Log out"
        >
          <Ionicons name="log-out-outline" size={22} color={theme.colors.danger} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  scrollContent: {
    paddingTop: theme.spacing.md,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    marginBottom: theme.spacing.md,
  },
  logo: {
    width: 42,
    height: 42,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.sm,
  },
  brandTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: '800',
    color: theme.colors.textPrimary,
  },
  brandSubtitle: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
  },
  sectionLabel: {
    paddingHorizontal: theme.spacing.md,
    fontSize: theme.fontSize.xs,
    fontWeight: '600',
    color: theme.colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: theme.spacing.sm,
  },
  navList: {
    paddingHorizontal: theme.spacing.sm,
    gap: 4,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    paddingVertical: theme.spacing.sm + 2,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
  },
  navItemActive: {
    backgroundColor: theme.colors.primarySoft,
  },
  navLabel: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textSecondary,
    fontWeight: '500',
  },
  navLabelActive: {
    color: theme.colors.primary,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  userRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.sm,
  },
  avatarText: {
    fontSize: theme.fontSize.md,
    fontWeight: '700',
    color: theme.colors.white,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: theme.fontSize.sm,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  userEmail: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
  },
  logoutButton: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

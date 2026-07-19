/**
 * Page intro block: small orange eyebrow label, large title, optional
 * description, and a divider — matching the dashboard header style.
 */

import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../constants';

export default function PageHeading({ eyebrow, title, description, divider = true }) {
  return (
    <View style={styles.wrap}>
      {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
      <Text style={styles.title}>{title}</Text>
      {description ? <Text style={styles.description}>{description}</Text> : null}
      {divider ? <View style={styles.divider} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: theme.spacing.lg,
  },
  eyebrow: {
    fontSize: theme.fontSize.xs,
    fontWeight: '800',
    color: theme.colors.primary,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: theme.spacing.xs,
  },
  title: {
    fontSize: theme.fontSize.xxl,
    fontWeight: '800',
    color: theme.colors.textPrimary,
  },
  description: {
    marginTop: theme.spacing.xs,
    fontSize: theme.fontSize.md,
    color: theme.colors.textSecondary,
    lineHeight: 22,
  },
  divider: {
    marginTop: theme.spacing.lg,
    height: 1,
    backgroundColor: theme.colors.divider,
  },
});

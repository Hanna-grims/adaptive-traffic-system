/**
 * Reusable card container with rounded corners and soft shadow.
 * Wrap dashboard stats, log items, and chart sections inside Card.
 */

import { StyleSheet, View } from 'react-native';
import { theme } from '../constants';

export default function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    ...theme.shadow.card,
  },
});

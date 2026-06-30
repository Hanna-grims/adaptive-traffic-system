/**
 * Reusable primary/secondary button used across auth and action flows.
 */

import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { theme } from '../constants';

const VARIANTS = {
  primary: {
    backgroundColor: theme.colors.primary,
    textColor: theme.colors.textOnDark,
    borderColor: theme.colors.primary,
  },
  secondary: {
    backgroundColor: theme.colors.white,
    textColor: theme.colors.primary,
    borderColor: theme.colors.border,
  },
  danger: {
    backgroundColor: theme.colors.danger,
    textColor: theme.colors.textOnDark,
    borderColor: theme.colors.danger,
  },
};

export default function Button({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
}) {
  const colors = VARIANTS[variant] ?? VARIANTS.primary;
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: colors.backgroundColor,
          borderColor: colors.borderColor,
          opacity: isDisabled ? 0.6 : pressed ? 0.85 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={colors.textColor} />
      ) : (
        <Text style={[styles.label, { color: colors.textColor }]}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.lg,
  },
  label: {
    fontSize: theme.fontSize.md,
    fontWeight: '600',
  },
});

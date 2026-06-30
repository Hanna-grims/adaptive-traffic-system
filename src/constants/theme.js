/**
 * Central theme object combining colors, spacing, and typography.
 * Import `theme` in screens/components instead of hard-coding values.
 */

import { Colors } from './colors';
import { BorderRadius, FontSize, Shadow, Spacing } from './layout';

export const theme = {
  colors: Colors,
  spacing: Spacing,
  borderRadius: BorderRadius,
  fontSize: FontSize,
  shadow: Shadow,
};

export { Colors, BorderRadius, FontSize, Shadow, Spacing };

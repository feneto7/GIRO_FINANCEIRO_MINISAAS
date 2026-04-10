/**
 * GIRO Design System - Dark Fintech Theme
 * All colors, spacing, and typography tokens
 */
export const Colors = {
  // Backgrounds
  bg: '#0F1923',
  card: '#1A2635',
  cardElevated: '#243447',

  // Brand
  income: '#00D68F',
  incomeLight: 'rgba(0, 214, 143, 0.12)',
  expense: '#FF3D71',
  expenseLight: 'rgba(255, 61, 113, 0.12)',
  accent: '#4D9FFF',
  accentLight: 'rgba(77, 159, 255, 0.12)',

  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#8FA3B8',
  textMuted: '#4A6070',

  // UI
  border: '#2D3F54',
  borderLight: 'rgba(255,255,255,0.06)',
  overlay: 'rgba(0,0,0,0.7)',

  // Status
  statusPaid: '#00D68F',
  statusPending: '#F6C90E',
  statusOverdue: '#FF3D71',
  statusPaidBg: 'rgba(0, 214, 143, 0.12)',
  statusPendingBg: 'rgba(246, 201, 14, 0.12)',
  statusOverdueBg: 'rgba(255, 61, 113, 0.12)',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const FontSize = {
  xs: 11,
  sm: 13,
  base: 15,
  md: 17,
  lg: 20,
  xl: 24,
  xxl: 32,
  hero: 42,
} as const;

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
} as const;

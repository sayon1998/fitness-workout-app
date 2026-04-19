// src/utils/theme.ts

export const COLORS = {
  // Primary Palette
  primary: '#00D4AA',
  primaryDark: '#00A884',
  primaryLight: '#4DFFDB',

  // Secondary
  secondary: '#1E3A5F',
  accent: '#FF6B6B',
  gold: '#FFD700',

  // Background
  bgDark: '#0A1628',
  bgCard: '#0F2240',
  bgCardLight: '#1A3355',

  // Light mode
  bgLight: '#F0F4F8',
  bgLightCard: '#FFFFFF',

  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#A0B4CC',
  textDark: '#0A1628',
  textMuted: '#6B8099',

  // Status
  success: '#00D4AA',
  warning: '#FFB347',
  error: '#FF6B6B',
  info: '#45B7D1',

  // Categories
  chest: '#FF6B6B',
  abs: '#FFE66D',
  legs: '#4ECDC4',
  arms: '#45B7D1',
  shoulders: '#96CEB4',
  fullBody: '#FF9F43',
  yoga: '#A29BFE',
};

export const GRADIENTS = {
  primary: ['#00D4AA', '#1E3A5F'],
  card: ['#0F2240', '#1A3355'],
  dark: ['#0A1628', '#0F2240'],
  accent: ['#FF6B6B', '#FF9F43'],
  gold: ['#FFD700', '#FF9F43'],
};

export const FONTS = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
  sizes: {
    xs: 11,
    sm: 13,
    base: 15,
    md: 17,
    lg: 19,
    xl: 22,
    xxl: 26,
    xxxl: 32,
    hero: 40,
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

export const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
};

export const SHADOWS = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  button: {
    shadowColor: '#00D4AA',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
  },
};

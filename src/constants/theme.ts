export const Colors = {
  primary: '#6C63FF',
  primaryDark: '#4A42D4',
  primaryLight: '#8B85FF',
  secondary: '#FF6584',
  secondaryDark: '#E04A6B',
  accent: '#00D4AA',
  accentDark: '#00B894',

  background: '#1A1A2E',
  backgroundLight: '#16213E',
  surface: '#0F3460',
  surfaceLight: '#1A4080',
  card: '#233554',

  text: '#FFFFFF',
  textSecondary: '#B8C5D6',
  textMuted: '#6B7A8D',
  textDark: '#1A1A2E',

  success: '#00D4AA',
  warning: '#FFB347',
  error: '#FF6B6B',
  info: '#54A0FF',

  gold: '#FFD700',
  silver: '#C0C0C0',
  bronze: '#CD7F32',

  timerNormal: '#00D4AA',
  timerWarning: '#FFB347',
  timerDanger: '#FF6B6B',

  border: '#2A3F5F',
  overlay: 'rgba(0, 0, 0, 0.7)',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const FontSizes = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  display: 40,
} as const;

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const Shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
} as const;

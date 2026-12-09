/**
 * ASCENSION design tokens.
 * Premium dark interface: black / charcoal, metallic accents, glowing orange.
 * A calmer variant (`calm`) softens the glow for sensitive wellbeing screens.
 */

export const palette = {
  black: '#0A0A0B',
  charcoal: '#141416',
  graphite: '#1D1D21',
  steel: '#2A2A30',
  steelLight: '#3A3A42',
  silver: '#C9CBD1',
  silverDim: '#8E9099',
  white: '#F5F5F7',

  ember: '#FF7A1A', // primary glowing orange
  emberBright: '#FF9A3D',
  emberDeep: '#E0570B',
  emberGlow: 'rgba(255, 122, 26, 0.35)',
  emberWash: 'rgba(255, 122, 26, 0.10)',

  // Pillar accents
  soul: '#E8B04A', // warm gold
  mind: '#9DB4FF', // soft steel blue
  body: '#FF7A1A', // ember

  // Calm variant for sensitive screens
  calm: '#C7A98A',
  calmWash: 'rgba(199, 169, 138, 0.12)',

  success: '#6FCF97',
  danger: '#FF6B6B',
} as const;

export const colors = {
  background: palette.black,
  surface: palette.charcoal,
  surfaceRaised: palette.graphite,
  border: palette.steel,
  borderStrong: palette.steelLight,
  text: palette.white,
  textSecondary: palette.silver,
  textMuted: palette.silverDim,
  accent: palette.ember,
  accentBright: palette.emberBright,
  accentWash: palette.emberWash,
  glow: palette.emberGlow,
} as const;

export const metallicGradient = ['#4A4A52', '#1D1D21', '#3A3A42'] as const;
export const emberGradient = [palette.emberBright, palette.ember, palette.emberDeep] as const;
export const backgroundGradient = ['#17171A', palette.black] as const;

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const radius = {
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
} as const;

export const type = {
  display: { fontSize: 32, lineHeight: 38, fontWeight: '800', letterSpacing: 0.5 },
  title: { fontSize: 24, lineHeight: 30, fontWeight: '700' },
  heading: { fontSize: 18, lineHeight: 24, fontWeight: '700' },
  body: { fontSize: 16, lineHeight: 24, fontWeight: '400' },
  bodyStrong: { fontSize: 16, lineHeight: 24, fontWeight: '600' },
  small: { fontSize: 14, lineHeight: 20, fontWeight: '400' },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '600', letterSpacing: 1.6 },
} as const;

export type TypeVariant = keyof typeof type;

export const pillars = {
  soul: { key: 'soul', label: 'Soul', verb: 'Reconnect', color: palette.soul, icon: 'moon-outline' },
  mind: { key: 'mind', label: 'Mind', verb: 'Rediscover', color: palette.mind, icon: 'sparkles-outline' },
  body: { key: 'body', label: 'Body', verb: 'Rebuild', color: palette.body, icon: 'barbell-outline' },
} as const;

export type PillarKey = keyof typeof pillars;

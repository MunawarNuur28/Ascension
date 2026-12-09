/**
 * Amal design tokens.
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

export const fonts = {
  script: 'GreatVibes_400Regular',
  serif: 'CormorantGaramond_600SemiBold',
  serifBold: 'CormorantGaramond_700Bold',
  serifItalic: 'CormorantGaramond_500Medium_Italic',
  sans: 'Jost_300Light',
  sansRegular: 'Jost_400Regular',
  sansMedium: 'Jost_500Medium',
} as const;

/**
 * Type pairing: a flowing script for moments of warmth (greetings, the brand line),
 * an elegant high-contrast serif for headings, and a light geometric sans for
 * comfortable reading. Script is never used for body text, to keep it easy to read.
 */
export const type = {
  script: { fontFamily: fonts.script, fontSize: 40, lineHeight: 52 },
  display: { fontVariant: ['lining-nums'], fontFamily: fonts.serif, fontSize: 36, lineHeight: 42 },
  title: { fontVariant: ['lining-nums'], fontFamily: fonts.serif, fontSize: 28, lineHeight: 34 },
  quote: { fontVariant: ['lining-nums'], fontFamily: fonts.serifItalic, fontSize: 28, lineHeight: 34 },
  heading: { fontVariant: ['lining-nums'], fontFamily: fonts.serifBold, fontSize: 22, lineHeight: 28 },
  body: { fontFamily: fonts.sans, fontSize: 16, lineHeight: 25 },
  bodyStrong: { fontFamily: fonts.sansMedium, fontSize: 16, lineHeight: 25 },
  small: { fontFamily: fonts.sansRegular, fontSize: 14, lineHeight: 21 },
  caption: { fontFamily: fonts.sansMedium, fontSize: 11, lineHeight: 16, letterSpacing: 2.2 },
} as const;

export type TypeVariant = keyof typeof type;

export const pillars = {
  soul: { key: 'soul', label: 'Soul', verb: 'Reconnect', color: palette.soul, icon: 'moon-outline' },
  mind: { key: 'mind', label: 'Mind', verb: 'Rediscover', color: palette.mind, icon: 'sparkles-outline' },
  body: { key: 'body', label: 'Body', verb: 'Rebuild', color: palette.body, icon: 'barbell-outline' },
} as const;

export type PillarKey = keyof typeof pillars;

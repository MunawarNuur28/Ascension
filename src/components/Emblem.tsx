import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { colors, metallicGradient } from '@/theme/tokens';

import { AppText } from './AppText';

/**
 * Placeholder for the circular cracked "A" emblem.
 * Swap for the founder-supplied logo asset in production.
 */
export function Emblem({ size = 72 }: { size?: number }) {
  const ring = Math.max(3, size * 0.08);
  return (
    <View style={[styles.glow, { width: size, height: size, borderRadius: size / 2 }]}>
      <LinearGradient
        colors={metallicGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ width: size, height: size, borderRadius: size / 2, padding: ring }}>
        <View style={[styles.core, { borderRadius: size / 2 }]}>
          <AppText
            style={{ fontSize: size * 0.5, lineHeight: size * 0.6, fontWeight: '900' }}
            color={colors.accent}>
            A
          </AppText>
        </View>
      </LinearGradient>
    </View>
  );
}

export function Wordmark() {
  return (
    <View style={styles.wordmark}>
      <Emblem size={40} />
      <View>
        <AppText variant="heading" style={{ letterSpacing: 4 }}>ASCENSION</AppText>
        <AppText variant="caption" muted style={{ fontSize: 9, letterSpacing: 2 }}>
          Built through adversity
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  glow: {
    shadowColor: colors.accent,
    shadowOpacity: 0.55,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 0 },
  },
  core: {
    flex: 1,
    backgroundColor: '#0D0D0F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  wordmark: { flexDirection: 'row', alignItems: 'center', gap: 12 },
});

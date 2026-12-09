import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, View } from 'react-native';

import { pillars, radius, spacing, type PillarKey } from '@/theme/tokens';

import { AppText } from './AppText';

export function PillarTag({ pillar }: { pillar: PillarKey }) {
  const p = pillars[pillar];
  return (
    <View style={[styles.tag, { borderColor: p.color }]}>
      <Ionicons name={p.icon} size={12} color={p.color} />
      <AppText variant="caption" color={p.color}>{p.label}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
  },
});

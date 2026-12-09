import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, Card, Screen, SectionHeader } from '@/components';
import { journeyStages, user } from '@/data/mock';
import { colors, pillars, radius, spacing, type PillarKey } from '@/theme/tokens';

const pillarRoutes: Record<PillarKey, Href> = { soul: '/soul', mind: '/mind', body: '/body' };
const pillarBlurb: Record<PillarKey, string> = {
  soul: 'Reflections, dua, gratitude and gentle reminders.',
  mind: 'Journal, check-ins, self-worth and confidence.',
  body: 'Workouts, programmes, live classes and nourishment.',
};

export default function JourneyScreen() {
  return (
    <Screen>
      <SectionHeader eyebrow="Your journey" title="Soul. Mind. Body." />

      <View style={{ gap: spacing.md }}>
        {(Object.keys(pillars) as PillarKey[]).map((k) => {
          const p = pillars[k];
          return (
            <Pressable key={k} accessibilityRole="button" onPress={() => router.push(pillarRoutes[k])} style={({ pressed }) => pressed && { opacity: 0.85 }}>
              <Card accentColor={p.color}>
                <View style={styles.pillarRow}>
                  <View style={[styles.iconWrap, { borderColor: p.color }]}>
                    <Ionicons name={p.icon} size={22} color={p.color} />
                  </View>
                  <View style={{ flex: 1, gap: spacing.xxs }}>
                    <AppText variant="caption" color={p.color}>{p.label}</AppText>
                    <AppText variant="heading">{p.verb}</AppText>
                    <AppText variant="small" muted>{pillarBlurb[k]}</AppText>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                </View>
              </Card>
            </Pressable>
          );
        })}
      </View>

      <SectionHeader eyebrow="Five stages" title="Your path" />
      <AppText variant="small" muted>Stages are flexible, never deadlines. Move at your own pace.</AppText>
      <View>
        {journeyStages.map((s, i) => {
          const current = s.id === user.journeyStage;
          const past = s.id < user.journeyStage;
          return (
            <View key={s.id} style={styles.stageRow}>
              <View style={{ alignItems: 'center' }}>
                <View style={[styles.node, (current || past) && styles.nodeActive, current && styles.nodeGlow]}>
                  <AppText variant="small" color={current || past ? '#120800' : colors.textMuted}>{s.id}</AppText>
                </View>
                {i < journeyStages.length - 1 ? <View style={[styles.line, past && { backgroundColor: colors.accent }]} /> : null}
              </View>
              <View style={{ flex: 1, gap: spacing.xxs, paddingBottom: spacing.xl }}>
                <AppText variant="heading" color={current ? colors.accent : colors.text}>{s.name}</AppText>
                <AppText variant="small" muted>{s.purpose}</AppText>
                {current ? <AppText variant="caption" color={colors.accent}>You are here</AppText> : null}
              </View>
            </View>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  pillarRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  iconWrap: { width: 48, height: 48, borderRadius: 24, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  stageRow: { flexDirection: 'row', gap: spacing.lg },
  node: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  nodeGlow: { shadowColor: colors.accent, shadowOpacity: 0.7, shadowRadius: 12, shadowOffset: { width: 0, height: 0 } },
  line: { width: 2, flex: 1, backgroundColor: colors.border, marginVertical: spacing.xs },
});

import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { AppText, Button, Card, Chip, ListRow, Screen, SectionHeader } from '@/components';
import { liveClasses, nutritionTips, programmes, signatureWorkouts } from '@/data/content';
import { colors, metallicGradient, palette, radius, spacing } from '@/theme/tokens';

export default function BodyScreen() {
  const [joined, setJoined] = useState<string | null>('p1');
  const [booked, setBooked] = useState<string[]>([]);

  return (
    <Screen>
      <View>
        <AppText variant="script" color={palette.body}>Rebuild</AppText>
        <AppText muted>Strength for an amanah. Move in a way that feels good, at home or in the gym.</AppText>
      </View>

      <SectionHeader eyebrow="Signature" title="Workouts" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.md }} style={{ marginHorizontal: -spacing.xl }}>
        <View style={{ width: spacing.xl - spacing.md }} />
        {signatureWorkouts.map((w) => (
          <LinearGradient key={w.id} colors={metallicGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ width: 180, borderRadius: radius.lg, padding: 1 }}>
            <View style={{ backgroundColor: colors.surface, borderRadius: radius.lg - 1, padding: spacing.lg, gap: spacing.xs, height: 150, justifyContent: 'space-between' }}>
              <AppText variant="caption" color={colors.accent}>{w.level}</AppText>
              <AppText variant="heading">{w.name}</AppText>
              <AppText variant="small" muted>{w.focus} · {w.minutes} min</AppText>
            </View>
          </LinearGradient>
        ))}
        <View style={{ width: spacing.xl - spacing.md }} />
      </ScrollView>

      <SectionHeader eyebrow="Transformation" title="Programmes" />
      <View style={{ gap: spacing.md }}>
        {programmes.map((p) => (
          <Card key={p.id} glow={joined === p.id}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <AppText variant="heading">{p.name}</AppText>
              <AppText variant="small" muted>{p.weeks} weeks</AppText>
            </View>
            <AppText variant="small" muted>{p.detail}</AppText>
            {joined === p.id ? (
              <AppText variant="small" color={colors.accent}>Your current programme · Week 1</AppText>
            ) : (
              <Chip label="Start this programme" onPress={() => setJoined(p.id)} />
            )}
          </Card>
        ))}
      </View>

      <SectionHeader eyebrow="This week" title="Live classes" />
      <Card>
        {liveClasses.map((c) => {
          const isBooked = booked.includes(c.id);
          return (
            <ListRow
              key={c.id}
              icon={c.type === 'Live' ? 'videocam-outline' : 'people-outline'}
              title={`${c.day} ${c.time} · ${c.name}`}
              detail={c.type}
              right={
                <Chip
                  label={isBooked ? 'Booked' : 'Book'}
                  selected={isBooked}
                  onPress={() => setBooked((b) => (isBooked ? b.filter((x) => x !== c.id) : [...b, c.id]))}
                />
              }
            />
          );
        })}
      </Card>

      <SectionHeader eyebrow="Nourish" title="Nutrition" />
      <View style={{ gap: spacing.md }}>
        {nutritionTips.map((n) => (
          <Card key={n.title} accentColor={palette.body}>
            <AppText variant="bodyStrong">{n.title}</AppText>
            <AppText variant="small" muted>{n.detail}</AppText>
          </Card>
        ))}
      </View>
      <Button variant="secondary" label="Log today’s progress" />
    </Screen>
  );
}

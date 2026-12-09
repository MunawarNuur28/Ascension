import Ionicons from '@expo/vector-icons/Ionicons';
import { View } from 'react-native';

import { AppText, Card, Chip, ProgressBar, Screen, SectionHeader } from '@/components';
import { milestones, nonScaleWins, weekActivity } from '@/data/content';
import { journeyStages, user } from '@/data/mock';
import { useApp } from '@/state/AppState';
import { colors, pillars, radius, spacing, type PillarKey } from '@/theme/tokens';

const keys: PillarKey[] = ['soul', 'mind', 'body'];

export default function ProgressScreen() {
  const { tasks } = useApp();
  const doneToday = tasks.filter((t) => t.status === 'done').length;
  const weekTotal = weekActivity.reduce((n, d) => n + d.soul + d.mind + d.body, 0) + doneToday;
  const stage = journeyStages[user.journeyStage - 1];

  return (
    <Screen>
      <SectionHeader eyebrow="Your progress" title="Look how far you’ve come" />

      <Card glow>
        <AppText variant="caption">This week</AppText>
        <AppText variant="display">{weekTotal}</AppText>
        <AppText muted>small acts of care across soul, mind and body</AppText>
      </Card>

      <Card style={{ gap: spacing.md }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          {weekActivity.map((d, i) => (
            <View key={i} style={{ alignItems: 'center', gap: spacing.xs }}>
              <View style={{ gap: 3 }}>
                {keys.map((k) => (
                  <View
                    key={k}
                    style={{
                      width: 26,
                      height: 14,
                      borderRadius: radius.sm / 2,
                      backgroundColor: d[k] ? pillars[k].color : colors.border,
                      opacity: d[k] ? 1 : 0.6,
                    }}
                  />
                ))}
              </View>
              <AppText variant="small" muted>{d.day}</AppText>
            </View>
          ))}
        </View>
        <View style={{ flexDirection: 'row', gap: spacing.lg, justifyContent: 'center' }}>
          {keys.map((k) => (
            <View key={k} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: pillars[k].color }} />
              <AppText variant="small" muted>{pillars[k].label}</AppText>
            </View>
          ))}
        </View>
      </Card>

      <Card>
        <AppText variant="caption">Stage {stage.id} of 5 · {stage.name}</AppText>
        <ProgressBar value={0.35} />
        <AppText variant="small" muted>{stage.purpose}</AppText>
      </Card>

      <SectionHeader eyebrow="Celebrate" title="Non-scale victories" />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
        {nonScaleWins.map((w) => (
          <Chip key={w} label={w} selected icon="sparkles-outline" />
        ))}
      </View>

      <SectionHeader eyebrow="Milestones" title="Your journey so far" />
      <View style={{ gap: spacing.md }}>
        {milestones.map((m) => (
          <Card key={m.id} style={m.done ? undefined : { opacity: 0.6 }}>
            <View style={{ flexDirection: 'row', gap: spacing.md, alignItems: 'center' }}>
              <Ionicons name={m.done ? 'ribbon' : 'ribbon-outline'} size={26} color={m.done ? colors.accent : colors.textMuted} />
              <View style={{ flex: 1 }}>
                <AppText variant="bodyStrong">{m.title}</AppText>
                <AppText variant="small" muted>{m.detail}</AppText>
              </View>
            </View>
          </Card>
        ))}
      </View>

      <Card>
        <AppText variant="caption">Weekly review · Sunday</AppText>
        <AppText variant="heading">Every effort counted</AppText>
        <AppText variant="small" muted>
          Each Sunday you’ll look back on the week, celebrate what went well and gently adjust your goals. No streaks to lose, no scores.
        </AppText>
      </Card>
    </Screen>
  );
}

import { router } from 'expo-router';
import { Switch, View } from 'react-native';

import { AppText, Button, Card, Chip, Screen, StepHeader } from '@/components';
import { goalOptions } from '@/data/roadmaps';
import { useApp, type Preferences } from '@/state/AppState';
import { colors, spacing } from '@/theme/tokens';

const faithOptions: { key: Preferences['faithContent']; label: string }[] = [
  { key: 'daily', label: 'Every day' },
  { key: 'sometimes', label: 'Sometimes' },
  { key: 'minimal', label: 'Keep it light' },
];

export default function GoalsScreen() {
  const { prefs, setPrefs } = useApp();
  const toggleGoal = (g: string) =>
    setPrefs({ goals: prefs.goals.includes(g) ? prefs.goals.filter((x) => x !== g) : [...prefs.goals, g] });

  return (
    <Screen>
      <StepHeader step={2} total={4} />
      <View style={{ gap: spacing.xs }}>
        <AppText variant="caption">Your intentions</AppText>
        <AppText variant="title">What brings you here?</AppText>
        <AppText muted>Choose as many as feel true. You can change these later.</AppText>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
        {goalOptions.map((g) => (
          <Chip key={g} label={g} selected={prefs.goals.includes(g)} onPress={() => toggleGoal(g)} />
        ))}
      </View>

      <View style={{ gap: spacing.sm }}>
        <AppText variant="heading">Faith in your plan</AppText>
        <AppText variant="small" muted>How often would you like Qur’an reflections and duas in your roadmap?</AppText>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
          {faithOptions.map((o) => (
            <Chip key={o.key} label={o.label} selected={prefs.faithContent === o.key} onPress={() => setPrefs({ faithContent: o.key })} />
          ))}
        </View>
      </View>

      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
          <View style={{ flex: 1, gap: spacing.xxs }}>
            <AppText variant="bodyStrong">Gentle salah reminders</AppText>
            <AppText variant="small" muted>Optional. Never a score, never guilt.</AppText>
          </View>
          <Switch
            value={prefs.spiritualReminders}
            onValueChange={(v) => setPrefs({ spiritualReminders: v })}
            trackColor={{ true: colors.accent, false: colors.border }}
            thumbColor={colors.text}
          />
        </View>
      </Card>

      <Button label="Continue" onPress={() => router.push('/onboarding/checkin')} />
    </Screen>
  );
}

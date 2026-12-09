import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { AppText, Button, Card, Chip, Emblem, ListRow, Screen, SectionHeader, ToggleRow } from '@/components';
import { COMPANION_NAME } from '@/data/companion';
import { user } from '@/data/mock';
import { goalOptions } from '@/data/roadmaps';
import { useApp } from '@/state/AppState';
import { colors, spacing } from '@/theme/tokens';

export default function ProfileScreen() {
  const { prefs, setPrefs, memories, forget, forgetAll, resetOnboarding } = useApp();
  const toggleGoal = (g: string) =>
    setPrefs({ goals: prefs.goals.includes(g) ? prefs.goals.filter((x) => x !== g) : [...prefs.goals, g] });

  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.lg }}>
        <Emblem size={64} />
        <View>
          <AppText variant="title">{user.firstName}</AppText>
          <AppText variant="small" muted>Digital member · since December 2026</AppText>
        </View>
      </View>

      <SectionHeader eyebrow="Intentions" title="Your goals" />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
        {goalOptions.map((g) => (
          <Chip key={g} label={g} selected={prefs.goals.includes(g)} onPress={() => toggleGoal(g)} />
        ))}
      </View>

      <SectionHeader eyebrow="Reminders" title="Notifications" />
      <Card style={{ gap: spacing.lg }}>
        <ToggleRow title="Salah reminders" detail="Gentle, optional nudges." value={prefs.spiritualReminders} onChange={(v) => setPrefs({ spiritualReminders: v })} />
        <ToggleRow title="Daily check-in" detail="A morning “how are you?”" value onChange={() => {}} />
      </Card>

      <SectionHeader eyebrow="Privacy" title={`What ${COMPANION_NAME} remembers`} />
      <Card style={{ gap: spacing.md }}>
        <ToggleRow
          title="Companion memory"
          detail="Lets the companion remember your goals and how you’ve been."
          value={prefs.memoryConsent}
          onChange={(v) => setPrefs({ memoryConsent: v })}
        />
        {prefs.memoryConsent ? (
          memories.length ? (
            <View style={{ gap: spacing.sm }}>
              {memories.map((m) => (
                <View key={m} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                  <AppText variant="small" style={{ flex: 1 }}>{m}</AppText>
                  <Pressable accessibilityRole="button" accessibilityLabel={`Forget: ${m}`} onPress={() => forget(m)} hitSlop={8}>
                    <Ionicons name="close-circle-outline" size={20} color={colors.textMuted} />
                  </Pressable>
                </View>
              ))}
              <Button variant="ghost" label="Forget everything" onPress={forgetAll} />
            </View>
          ) : (
            <AppText variant="small" muted>Nothing remembered yet.</AppText>
          )
        ) : (
          <AppText variant="small" muted>Memory is off. Nothing is being remembered.</AppText>
        )}
      </Card>

      <Card>
        <ListRow icon="diamond-outline" title="Membership" detail="Digital · £19.99 / month (sample)" onPress={() => router.push('/membership')} />
        <ListRow icon="download-outline" title="Download my data" detail="Get a copy of everything you’ve shared." />
        <ListRow icon="trash-outline" iconColor={colors.textMuted} title="Delete my account" detail="Permanently remove your data." />
      </Card>

      <SectionHeader eyebrow="Prototype tools" title="For the founder" />
      <Card>
        <ListRow icon="create-outline" title="Founder studio" detail="Content management concept" onPress={() => router.push('/studio')} />
        <ListRow icon="color-palette-outline" title="Design system" detail="Colours, type and components" onPress={() => router.push('/design')} />
        <ListRow
          icon="refresh-outline"
          title="Restart onboarding"
          detail="Replay the first-time experience"
          onPress={() => {
            resetOnboarding();
            router.replace('/onboarding');
          }}
        />
      </Card>
    </Screen>
  );
}

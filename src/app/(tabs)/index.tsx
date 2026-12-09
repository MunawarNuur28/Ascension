import { Redirect, router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { AppText, Button, Card, MoodPicker, ProgressBar, Screen, SectionHeader, TaskCard, Wordmark } from '@/components';
import { COMPANION_NAME } from '@/data/companion';
import { journeyStages, todaysReflection, user } from '@/data/mock';
import { useApp } from '@/state/AppState';
import { colors, palette, spacing } from '@/theme/tokens';

const moodResponse = {
  strong: 'Alhamdulillah. Today’s plan has a little more challenge in it.',
  okay: 'Steady is good. Here are three small steps.',
  tired: 'Let’s go gently today. Fewer steps, and rest counts.',
  struggling: 'I’m sorry today is hard. Just two tiny acts of care, nothing more.',
} as const;

export default function HomeScreen() {
  const { onboarded, mood, setMood, tasks, setTaskStatus } = useApp();
  if (!onboarded) return <Redirect href="/onboarding" />;

  const finished = tasks.filter((t) => t.status !== 'todo').length;
  const stage = journeyStages[user.journeyStage - 1];
  const allDone = finished === tasks.length;

  return (
    <Screen>
      <Wordmark />

      <View>
        <AppText variant="script">Assalamu alaikum,</AppText>
        <AppText variant="display">{user.firstName}</AppText>
        <AppText muted>Another opportunity to grow.</AppText>
      </View>

      <Card glow>
        <AppText variant="caption">Today’s reflection</AppText>
        <AppText variant="quote">“{todaysReflection.text}”</AppText>
        <AppText variant="small" color={colors.accent}>{todaysReflection.source}</AppText>
      </Card>

      <View style={{ gap: spacing.md }}>
        <SectionHeader eyebrow="Check-in" title="How are you feeling?" />
        <MoodPicker value={mood} onChange={setMood} />
        {mood ? (
          <AppText variant="small" color={colors.textSecondary}>
            {moodResponse[mood]}
          </AppText>
        ) : null}
        {mood === 'struggling' ? (
          <Pressable accessibilityRole="link" onPress={() => router.push('/support')}>
            <AppText variant="small" color={palette.calm} style={{ textDecorationLine: 'underline' }}>
              Need to talk to someone now?
            </AppText>
          </Pressable>
        ) : null}
      </View>

      <View style={{ gap: spacing.md }}>
        <SectionHeader eyebrow={`Stage ${stage.id} · ${stage.name}`} title="Today’s roadmap" />
        <View style={{ gap: spacing.xs }}>
          <ProgressBar value={finished / tasks.length} />
          <AppText variant="small" muted>
            {allDone ? 'All done for today. Be proud of showing up.' : `${finished} of ${tasks.length} steps`}
          </AppText>
        </View>
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onStatus={(s) => setTaskStatus(task.id, s)} />
        ))}
      </View>

      <Card>
        <AppText variant="caption">{COMPANION_NAME} · your companion</AppText>
        <AppText variant="heading">How are you really feeling?</AppText>
        <Button label="Open chat" onPress={() => router.navigate('/companion')} />
      </Card>
    </Screen>
  );
}

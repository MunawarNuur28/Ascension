import { router } from 'expo-router';
import { View } from 'react-native';

import { AppText, Button, Screen, StepHeader, TaskCard } from '@/components';
import { useApp } from '@/state/AppState';
import { spacing } from '@/theme/tokens';

export default function PreviewScreen() {
  const { tasks, mood, completeOnboarding } = useApp();
  const gentle = mood === 'tired' || mood === 'struggling';
  return (
    <Screen>
      <StepHeader step={4} total={4} />
      <View style={{ gap: spacing.xs }}>
        <AppText variant="caption">Stage 1 · Awaken</AppText>
        <AppText variant="title">{gentle ? 'A gentle start' : 'Your first roadmap'}</AppText>
        <AppText muted>
          {gentle
            ? 'Fewer, softer steps for today. Rest counts too.'
            : 'A few small steps across soul, mind and body. Edit, skip or move anything.'}
        </AppText>
      </View>
      <View style={{ gap: spacing.md }}>
        {tasks.map((t) => (
          <TaskCard key={t.id} task={t} />
        ))}
      </View>
      <Button
        label="Take me home"
        onPress={() => {
          completeOnboarding();
          router.replace('/');
        }}
      />
    </Screen>
  );
}

import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { AppText, Button, MoodPicker, Screen, StepHeader } from '@/components';
import { useApp } from '@/state/AppState';
import { palette, spacing } from '@/theme/tokens';

export default function CheckinScreen() {
  const { mood, setMood } = useApp();
  return (
    <Screen calm>
      <StepHeader step={3} total={4} />
      <View style={{ gap: spacing.xs }}>
        <AppText variant="caption">Optional check-in</AppText>
        <AppText variant="title">How are you feeling today?</AppText>
        <AppText muted>There’s no right answer. We’ll shape today’s plan around you.</AppText>
      </View>
      <MoodPicker value={mood} onChange={setMood} />
      <View style={{ gap: spacing.sm }}>
        <Button label="See my roadmap" onPress={() => router.push('/onboarding/preview')} />
        <Button variant="ghost" label="Skip for now" onPress={() => router.push('/onboarding/preview')} />
      </View>
      <Pressable accessibilityRole="link" onPress={() => router.push('/support')} style={{ alignSelf: 'center' }}>
        <AppText variant="small" color={palette.calm} style={{ textDecorationLine: 'underline' }}>
          I don’t feel safe right now
        </AppText>
      </Pressable>
    </Screen>
  );
}

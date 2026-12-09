import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Switch, View } from 'react-native';

import { AppText, Button, Card, Screen, StepHeader } from '@/components';
import { COMPANION_NAME } from '@/data/companion';
import { useApp } from '@/state/AppState';
import { colors, spacing } from '@/theme/tokens';

const points = [
  { icon: 'sparkles-outline', text: `${COMPANION_NAME} is an AI companion, not a person, therapist or scholar.` },
  { icon: 'book-outline', text: 'Islamic guidance comes from a reviewed library with sources. Nothing is invented.' },
  { icon: 'lock-closed-outline', text: 'Sensitive questions are always optional. You can view, edit or delete what is remembered.' },
  { icon: 'heart-outline', text: 'If you are ever in danger, you will be pointed to real people who can help.' },
] as const;

export default function CompanionIntroScreen() {
  const { prefs, setPrefs } = useApp();
  return (
    <Screen>
      <StepHeader step={1} total={4} />
      <View style={{ gap: spacing.xs }}>
        <AppText variant="caption">Your companion</AppText>
        <AppText variant="title">Meet {COMPANION_NAME}</AppText>
        <AppText muted>Encouraging, honest and always on your side.</AppText>
      </View>
      <View style={{ gap: spacing.md }}>
        {points.map((p) => (
          <View key={p.text} style={{ flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start' }}>
            <Ionicons name={p.icon} size={20} color={colors.accent} style={{ marginTop: 2 }} />
            <AppText style={{ flex: 1 }}>{p.text}</AppText>
          </View>
        ))}
      </View>
      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
          <View style={{ flex: 1, gap: spacing.xxs }}>
            <AppText variant="bodyStrong">Let {COMPANION_NAME} remember my goals</AppText>
            <AppText variant="small" muted>You can change this anytime in Profile.</AppText>
          </View>
          <Switch
            value={prefs.memoryConsent}
            onValueChange={(v) => setPrefs({ memoryConsent: v })}
            trackColor={{ true: colors.accent, false: colors.border }}
            thumbColor={colors.text}
          />
        </View>
      </Card>
      <Button label="I understand" onPress={() => router.push('/onboarding/goals')} />
    </Screen>
  );
}

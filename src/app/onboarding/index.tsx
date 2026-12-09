import { router } from 'expo-router';
import { View } from 'react-native';

import { AppText, Button, Emblem, Screen } from '@/components';
import { colors, spacing } from '@/theme/tokens';

export default function WelcomeScreen() {
  return (
    <Screen>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.xl, paddingVertical: spacing.xxxl }}>
        <Emblem size={128} />
        <View style={{ alignItems: 'center', gap: spacing.xs }}>
          <AppText variant="display" style={{ letterSpacing: 10 }}>AMAL</AppText>
          <AppText variant="script" color={colors.accent} style={{ fontSize: 28, lineHeight: 36 }}>Built through adversity</AppText>
        </View>
        <AppText variant="body" muted style={{ textAlign: 'center' }}>
          A space to rebuild your body, rediscover your mind and reconnect your soul. Wherever you are starting from, you are welcome here.
        </AppText>
      </View>
      <View style={{ gap: spacing.sm }}>
        <Button label="Begin my journey" onPress={() => router.push('/onboarding/companion')} />
        <AppText variant="small" muted style={{ textAlign: 'center' }}>Prototype · sample data only</AppText>
      </View>
    </Screen>
  );
}

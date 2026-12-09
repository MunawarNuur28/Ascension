import { router } from 'expo-router';
import { View } from 'react-native';

import { AppText, Button, Screen, SupportCard } from '@/components';
import { palette, spacing } from '@/theme/tokens';

export default function SupportScreen() {
  return (
    <Screen calm>
      <View style={{ gap: spacing.sm, paddingTop: spacing.lg }}>
        <AppText variant="script" color={palette.calm}>We’re here with you</AppText>
        <AppText variant="body" muted>
          Your safety matters more than any plan. Amal is not an emergency service, so please reach a person who can help right now.
        </AppText>
      </View>
      <SupportCard />
      <Button variant="ghost" label="Return to the app" onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} />
    </Screen>
  );
}

import { Linking, View } from 'react-native';

import { palette, spacing } from '@/theme/tokens';

import { AppText } from './AppText';
import { Button } from './Button';
import { Card } from './Card';

/** UK crisis resources from the blueprint. Must be localised and reviewed before release. */
export function SupportCard() {
  return (
    <Card accentColor={palette.calm} style={{ gap: spacing.md }}>
      <AppText variant="heading">You don’t have to go through this alone</AppText>
      <AppText variant="small" muted>
        If you are in immediate danger, call 999 now. If you need someone to listen, Samaritans are free, any time, day or night.
      </AppText>
      <View style={{ gap: spacing.sm }}>
        <Button label="Call 999 (emergency)" onPress={() => Linking.openURL('tel:999')} />
        <Button variant="secondary" label="Call Samaritans: 116 123" onPress={() => Linking.openURL('tel:116123')} />
      </View>
      <AppText variant="small" muted>
        You could also reach out to someone you trust: a friend, family member, GP or imam.
      </AppText>
    </Card>
  );
}

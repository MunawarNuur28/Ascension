import { AppText, Card, Screen, SectionHeader } from '@/components';
import { router } from 'expo-router';
import { Button } from '@/components';
export default function ProfileScreen() {
  return (
    <Screen>
      <SectionHeader eyebrow="profile" title="Your profile" />
      <Card>
        <AppText muted>Coming in the next build step.</AppText>
      </Card>
      <Button variant="secondary" label="View design system" onPress={() => router.push('/design')} />
    </Screen>
  );
}

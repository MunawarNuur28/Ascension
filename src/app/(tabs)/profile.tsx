import { router } from 'expo-router';

import { AppText, Button, Card, Screen, SectionHeader } from '@/components';
import { useApp } from '@/state/AppState';

export default function ProfileScreen() {
  const { resetOnboarding } = useApp();
  return (
    <Screen>
      <SectionHeader eyebrow="Profile" title="Your profile" />
      <Card>
        <AppText muted>Goals, reminders, privacy and memory settings arrive in the next build step.</AppText>
      </Card>
      <Button variant="secondary" label="View design system" onPress={() => router.push('/design')} />
      <Button
        variant="ghost"
        label="Restart onboarding (demo)"
        onPress={() => {
          resetOnboarding();
          router.replace('/onboarding');
        }}
      />
    </Screen>
  );
}

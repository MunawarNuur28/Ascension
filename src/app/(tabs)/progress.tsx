import { AppText, Card, Screen, SectionHeader } from '@/components';

export default function ProgressScreen() {
  return (
    <Screen>
      <SectionHeader eyebrow="progress" title="Your progress" />
      <Card>
        <AppText muted>Coming in the next build step.</AppText>
      </Card>

    </Screen>
  );
}

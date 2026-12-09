import { AppText, Card, Screen, SectionHeader } from '@/components';

export default function JourneyScreen() {
  return (
    <Screen>
      <SectionHeader eyebrow="journey" title="Your journey" />
      <Card>
        <AppText muted>Coming in the next build step.</AppText>
      </Card>

    </Screen>
  );
}

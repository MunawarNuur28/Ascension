import { AppText, Card, Screen, SectionHeader } from '@/components';

export default function CompanionScreen() {
  return (
    <Screen calm>
      <SectionHeader eyebrow="companion" title="Your companion" />
      <Card>
        <AppText muted>Coming in the next build step.</AppText>
      </Card>

    </Screen>
  );
}

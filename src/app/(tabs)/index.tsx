import { router } from 'expo-router';
import { View } from 'react-native';

import { AppText, Button, Card, PillarTag, Screen, SectionHeader, Wordmark } from '@/components';
import { todaysReflection, todaysRoadmap, user } from '@/data/mock';
import { colors, spacing } from '@/theme/tokens';

export default function HomeScreen() {
  return (
    <Screen>
      <Wordmark />

      <View style={{ gap: spacing.xs }}>
        <AppText variant="script">Assalamu alaikum,</AppText>
        <AppText variant="display">{user.firstName}</AppText>
        <AppText muted>Another opportunity to grow.</AppText>
      </View>

      <Card glow>
        <AppText variant="caption">Today’s reflection</AppText>
        <AppText variant="quote">“{todaysReflection.text}”</AppText>
        <AppText variant="small" color={colors.accent}>{todaysReflection.source}</AppText>
      </Card>

      <SectionHeader eyebrow="Your roadmap" title="Three small steps" />
      <View style={{ gap: spacing.md }}>
        {todaysRoadmap.map((task) => (
          <Card key={task.id}>
            <PillarTag pillar={task.pillar} />
            <AppText variant="heading">{task.title}</AppText>
            <AppText variant="small" muted>{task.detail} · {task.minutes} min</AppText>
          </Card>
        ))}
      </View>

      <Card>
        <AppText variant="caption">Your companion</AppText>
        <AppText variant="heading">How are you really feeling?</AppText>
        <Button label="Open chat" onPress={() => router.navigate('/companion')} />
      </Card>
    </Screen>
  );
}

import { View } from 'react-native';

import { AppText, Button, Card, Emblem, PillarTag, Screen, SectionHeader } from '@/components';
import { colors, palette, radius, spacing, type as typeScale, type TypeVariant } from '@/theme/tokens';

const swatches: [string, string][] = [
  ['Black', palette.black],
  ['Charcoal', palette.charcoal],
  ['Graphite', palette.graphite],
  ['Steel', palette.steel],
  ['Silver', palette.silver],
  ['Ember', palette.ember],
  ['Soul', palette.soul],
  ['Mind', palette.mind],
  ['Calm', palette.calm],
];

export default function DesignSystemScreen() {
  return (
    <Screen>
      <View style={{ alignItems: 'center', paddingVertical: spacing.lg }}>
        <Emblem size={112} />
      </View>

      <SectionHeader eyebrow="Colour" title="Palette" />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md }}>
        {swatches.map(([name, hex]) => (
          <View key={name} style={{ width: 88, gap: spacing.xs }}>
            <View style={{ height: 56, borderRadius: radius.md, backgroundColor: hex, borderWidth: 1, borderColor: colors.border }} />
            <AppText variant="small">{name}</AppText>
            <AppText variant="small" muted>{hex}</AppText>
          </View>
        ))}
      </View>

      <SectionHeader eyebrow="Type" title="Scale" />
      {(Object.keys(typeScale) as TypeVariant[]).map((v) => (
        <AppText key={v} variant={v}>{v} · Rebuild your body</AppText>
      ))}

      <SectionHeader eyebrow="Components" title="Building blocks" />
      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        <PillarTag pillar="soul" />
        <PillarTag pillar="mind" />
        <PillarTag pillar="body" />
      </View>
      <Button label="Primary action" />
      <Button variant="secondary" label="Secondary action" />
      <Button variant="ghost" label="Ghost action" />
      <Card><AppText>Standard card</AppText></Card>
      <Card glow><AppText>Glowing card for highlights</AppText></Card>
      <Card accentColor={palette.soul}><AppText>Pillar-accented card</AppText></Card>
    </Screen>
  );
}

import { View } from 'react-native';

import { spacing } from '@/theme/tokens';

import { AppText } from './AppText';

export function SectionHeader({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <View style={{ gap: spacing.xs }}>
      {eyebrow ? <AppText variant="caption" muted>{eyebrow}</AppText> : null}
      <AppText variant="title">{title}</AppText>
    </View>
  );
}

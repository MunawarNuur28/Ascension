import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps, ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { colors, spacing } from '@/theme/tokens';

import { AppText } from './AppText';

type Props = {
  icon?: ComponentProps<typeof Ionicons>['name'];
  iconColor?: string;
  title: string;
  detail?: string;
  right?: ReactNode;
  onPress?: () => void;
};

export function ListRow({ icon, iconColor = colors.accent, title, detail, right, onPress }: Props) {
  const body = (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.sm }}>
      {icon ? <Ionicons name={icon} size={22} color={iconColor} /> : null}
      <View style={{ flex: 1, gap: spacing.xxs }}>
        <AppText variant="bodyStrong">{title}</AppText>
        {detail ? <AppText variant="small" muted>{detail}</AppText> : null}
      </View>
      {right ?? (onPress ? <Ionicons name="chevron-forward" size={18} color={colors.textMuted} /> : null)}
    </View>
  );
  return onPress ? (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => pressed && { opacity: 0.7 }}>
      {body}
    </Pressable>
  ) : (
    body
  );
}

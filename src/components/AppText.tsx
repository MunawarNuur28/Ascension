import { Text, type TextProps } from 'react-native';

import { colors, type as typeScale, type TypeVariant } from '@/theme/tokens';

type Props = TextProps & {
  variant?: TypeVariant;
  color?: string;
  muted?: boolean;
};

export function AppText({ variant = 'body', color, muted, style, ...rest }: Props) {
  const base = typeScale[variant];
  const resolved = color ?? (muted ? colors.textMuted : variant === 'caption' ? colors.textSecondary : colors.text);
  return (
    <Text
      {...rest}
      style={[base, { color: resolved }, variant === 'caption' && { textTransform: 'uppercase' }, style]}
    />
  );
}

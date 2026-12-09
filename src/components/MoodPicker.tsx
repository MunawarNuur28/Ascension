import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { moods, type Mood } from '@/data/roadmaps';
import { colors, radius, spacing } from '@/theme/tokens';

import { AppText } from './AppText';

export function MoodPicker({ value, onChange }: { value: Mood | null; onChange: (m: Mood) => void }) {
  return (
    <View style={styles.grid}>
      {moods.map((m) => {
        const selected = value === m.key;
        return (
          <Pressable
            key={m.key}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            accessibilityLabel={`${m.label}. ${m.hint}`}
            onPress={() => onChange(m.key)}
            style={({ pressed }) => [styles.item, selected && styles.selected, pressed && { opacity: 0.85 }]}>
            <Ionicons
              name={m.icon as ComponentProps<typeof Ionicons>['name']}
              size={22}
              color={selected ? colors.accent : colors.textSecondary}
            />
            <AppText variant="bodyStrong">{m.label}</AppText>
            <AppText variant="small" muted>{m.hint}</AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  item: {
    flexBasis: '47%',
    flexGrow: 1,
    gap: spacing.xxs,
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  selected: { borderColor: colors.accent, backgroundColor: colors.accentWash },
});

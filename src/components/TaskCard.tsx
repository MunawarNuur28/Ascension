import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, View } from 'react-native';

import type { RoadmapTask, TaskStatus } from '@/data/roadmaps';
import { colors, pillars, radius, spacing } from '@/theme/tokens';

import { AppText } from './AppText';
import { Card } from './Card';
import { PillarTag } from './PillarTag';

const statusLabel: Record<Exclude<TaskStatus, 'todo'>, string> = {
  done: 'Done. Well done.',
  skipped: 'Skipped. That’s okay.',
  later: 'Moved to tomorrow',
};

type Props = {
  task: RoadmapTask;
  onStatus?: (s: TaskStatus) => void;
};

export function TaskCard({ task, onStatus }: Props) {
  const done = task.status !== 'todo';
  return (
    <Card accentColor={pillars[task.pillar].color} style={done ? { opacity: 0.6 } : undefined}>
      <View style={styles.row}>
        <PillarTag pillar={task.pillar} />
        <AppText variant="small" muted>{task.minutes} min</AppText>
      </View>
      <AppText variant="heading" style={task.status === 'done' && styles.strike}>{task.title}</AppText>
      <AppText variant="small" muted>{task.detail}</AppText>
      {onStatus ? (
        done ? (
          <View style={styles.row}>
            <AppText variant="small" color={task.status === 'done' ? colors.accent : colors.textSecondary}>
              {statusLabel[task.status as Exclude<TaskStatus, 'todo'>]}
            </AppText>
            <Pressable onPress={() => onStatus('todo')} hitSlop={8}>
              <AppText variant="small" muted>Undo</AppText>
            </Pressable>
          </View>
        ) : (
          <View style={styles.actions}>
            <Action icon="checkmark" label="Done" primary onPress={() => onStatus('done')} />
            <Action icon="play-skip-forward-outline" label="Skip" onPress={() => onStatus('skipped')} />
            <Action icon="calendar-outline" label="Tomorrow" onPress={() => onStatus('later')} />
          </View>
        )
      ) : null}
    </Card>
  );
}

function Action({ icon, label, onPress, primary }: { icon: 'checkmark' | 'play-skip-forward-outline' | 'calendar-outline'; label: string; onPress: () => void; primary?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.action, primary && styles.actionPrimary, pressed && { opacity: 0.8 }]}>
      <Ionicons name={icon} size={14} color={primary ? colors.accent : colors.textSecondary} />
      <AppText variant="small" color={primary ? colors.text : colors.textSecondary}>{label}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  strike: { textDecorationLine: 'line-through' },
  actions: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.xs },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
  },
  actionPrimary: { borderColor: colors.accent, backgroundColor: colors.accentWash },
});

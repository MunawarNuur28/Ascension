import { useState } from 'react';
import { View } from 'react-native';

import { AppText, Card, Chip, Screen, SectionHeader } from '@/components';
import { reflections, signatureWorkouts } from '@/data/content';
import { colors, palette, spacing } from '@/theme/tokens';

type Status = 'Draft' | 'In review' | 'Approved';
const statusColor: Record<Status, string> = { Draft: colors.textMuted, 'In review': palette.soul, Approved: palette.success };

const initial = [
  ...reflections.slice(0, 3).map((r, i) => ({ id: r.id, title: r.text, kind: 'Reflection', status: (i === 0 ? 'Approved' : 'In review') as Status })),
  ...signatureWorkouts.slice(0, 3).map((w, i) => ({ id: w.id, title: w.name, kind: 'Workout', status: (i === 2 ? 'Draft' : 'Approved') as Status })),
];

export default function StudioScreen() {
  const [items, setItems] = useState(initial);
  const [filter, setFilter] = useState<Status | 'All'>('All');
  const list = filter === 'All' ? items : items.filter((i) => i.status === filter);

  return (
    <Screen>
      <View>
        <AppText variant="script">Founder studio</AppText>
        <AppText muted>A concept for managing content. Nothing reaches members until it’s approved by a qualified reviewer.</AppText>
      </View>

      <View style={{ flexDirection: 'row', gap: spacing.md }}>
        {(['Draft', 'In review', 'Approved'] as Status[]).map((s) => (
          <Card key={s} style={{ flex: 1, alignItems: 'center' }}>
            <AppText variant="title" color={statusColor[s]}>{items.filter((i) => i.status === s).length}</AppText>
            <AppText variant="small" muted>{s}</AppText>
          </Card>
        ))}
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
        {(['All', 'Draft', 'In review', 'Approved'] as const).map((f) => (
          <Chip key={f} label={f} selected={filter === f} onPress={() => setFilter(f)} />
        ))}
      </View>

      <SectionHeader eyebrow="Library" title="Content" />
      <View style={{ gap: spacing.md }}>
        {list.map((i) => (
          <Card key={i.id}>
            <AppText variant="caption">{i.kind}</AppText>
            <AppText variant="bodyStrong">{i.title}</AppText>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <AppText variant="small" color={statusColor[i.status]}>● {i.status}</AppText>
              {i.status !== 'Approved' ? (
                <Chip
                  label={i.status === 'Draft' ? 'Send for review' : 'Approve'}
                  onPress={() =>
                    setItems((cur) => cur.map((x) => (x.id === i.id ? { ...x, status: x.status === 'Draft' ? 'In review' : 'Approved' } : x)))
                  }
                />
              ) : null}
            </View>
          </Card>
        ))}
      </View>
    </Screen>
  );
}

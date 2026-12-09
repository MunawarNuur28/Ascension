import { useState } from 'react';
import { View } from 'react-native';

import { AppText, Card, Chip, Screen, SectionHeader, ToggleRow } from '@/components';
import { reflections, soulThemes } from '@/data/content';
import { useApp } from '@/state/AppState';
import { colors, palette, spacing } from '@/theme/tokens';

export default function SoulScreen() {
  const { prefs, setPrefs } = useApp();
  const [theme, setTheme] = useState<string | null>(null);
  const [saved, setSaved] = useState<string[]>([]);
  const list = theme ? reflections.filter((r) => r.theme === theme) : reflections;

  return (
    <Screen>
      <View>
        <AppText variant="script" color={palette.soul}>Reconnect</AppText>
        <AppText muted>Rediscover faith, purpose and peace, at your own pace.</AppText>
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
        <Chip label="All" selected={!theme} onPress={() => setTheme(null)} />
        {['Hope', 'Sabr', 'Peace', 'Tawakkul', 'Strength'].map((t) => (
          <Chip key={t} label={t} selected={theme === t} onPress={() => setTheme(t)} />
        ))}
      </View>

      <View style={{ gap: spacing.md }}>
        {list.map((r) => {
          const isSaved = saved.includes(r.id);
          return (
            <Card key={r.id} accentColor={palette.soul}>
              <AppText variant="caption" color={palette.soul}>{r.theme}</AppText>
              <AppText variant="quote" style={{ fontSize: 24, lineHeight: 30 }}>“{r.text}”</AppText>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <AppText variant="small" color={colors.accent}>{r.source}</AppText>
                <AppText
                  variant="small"
                  color={isSaved ? palette.soul : colors.textMuted}
                  onPress={() => setSaved((s) => (isSaved ? s.filter((x) => x !== r.id) : [...s, r.id]))}>
                  {isSaved ? '★ Saved' : '☆ Save'}
                </AppText>
              </View>
            </Card>
          );
        })}
      </View>

      <SectionHeader eyebrow="Explore" title="Themes" />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
        {soulThemes.map((t) => (
          <Chip key={t} label={t} />
        ))}
      </View>

      <Card>
        <ToggleRow
          title="Gentle salah reminders"
          detail="Optional. Never a score, never guilt."
          value={prefs.spiritualReminders}
          onChange={(v) => setPrefs({ spiritualReminders: v })}
        />
      </Card>

      <AppText variant="small" muted>Sample translations. All religious content will be reviewed by a qualified scholar before release.</AppText>
    </Screen>
  );
}

import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { TextInput, View } from 'react-native';

import { AppText, Button, Card, Chip, Screen, SectionHeader } from '@/components';
import { journalPrompts, mindTopics } from '@/data/content';
import { useApp } from '@/state/AppState';
import { colors, fonts, palette, radius, spacing } from '@/theme/tokens';

export default function MindScreen() {
  const { journal, addJournalEntry } = useApp();
  const [prompt, setPrompt] = useState(journalPrompts[0]);
  const [text, setText] = useState('');

  return (
    <Screen>
      <View>
        <AppText variant="script" color={palette.mind}>Rediscover</AppText>
        <AppText muted>A quiet space for your thoughts. Only you can see your journal.</AppText>
      </View>

      <Card accentColor={palette.mind} style={{ gap: spacing.md }}>
        <AppText variant="caption" color={palette.mind}>Journal</AppText>
        <AppText variant="quote" style={{ fontSize: 24, lineHeight: 30 }}>{prompt}</AppText>
        <TextInput
          value={text}
          onChangeText={setText}
          multiline
          placeholder="Write freely…"
          placeholderTextColor={colors.textMuted}
          style={{
            minHeight: 110,
            textAlignVertical: 'top',
            padding: spacing.md,
            borderRadius: radius.md,
            borderWidth: 1,
            borderColor: colors.borderStrong,
            backgroundColor: colors.background,
            color: colors.text,
            fontFamily: fonts.sansRegular,
            fontSize: 16,
          }}
        />
        <Button
          label="Save entry"
          disabled={!text.trim()}
          onPress={() => {
            addJournalEntry(prompt, text.trim());
            setText('');
          }}
        />
      </Card>

      <View style={{ gap: spacing.sm }}>
        <AppText variant="small" muted>Try another prompt</AppText>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
          {journalPrompts.map((p) => (
            <Chip key={p} label={p} selected={p === prompt} onPress={() => setPrompt(p)} />
          ))}
        </View>
      </View>

      <SectionHeader eyebrow="Your entries" title="Reflections" />
      <View style={{ gap: spacing.md }}>
        {journal.map((j) => (
          <Card key={j.id}>
            <AppText variant="small" muted>{j.date} · {j.prompt}</AppText>
            <AppText>{j.text}</AppText>
          </Card>
        ))}
      </View>

      <SectionHeader eyebrow="Grow" title="Guided topics" />
      <View style={{ gap: spacing.md }}>
        {mindTopics.map((t) => (
          <Card key={t.title}>
            <View style={{ flexDirection: 'row', gap: spacing.md, alignItems: 'center' }}>
              <Ionicons name={t.icon} size={22} color={palette.mind} />
              <View style={{ flex: 1 }}>
                <AppText variant="bodyStrong">{t.title}</AppText>
                <AppText variant="small" muted>{t.detail}</AppText>
              </View>
            </View>
          </Card>
        ))}
      </View>
    </Screen>
  );
}

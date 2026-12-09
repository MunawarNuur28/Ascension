import Ionicons from '@expo/vector-icons/Ionicons';
import { useRef, useState, type ComponentRef } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText, Button, Chip, Emblem, SupportCard } from '@/components';
import { COMPANION_NAME, type ChatMessage } from '@/data/companion';
import { useApp } from '@/state/AppState';
import { colors, fonts, palette, radius, spacing } from '@/theme/tokens';

const quickReplies = ['I feel lost today', 'I’m so tired', 'Feeling strong!', 'I’m not safe right now'];

export default function CompanionScreen() {
  const { messages, sendMessage, setMood } = useApp();
  const [draft, setDraft] = useState('');
  const [adjusted, setAdjusted] = useState<string[]>([]);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);

  const send = (text: string) => {
    const t = text.trim();
    if (!t) return;
    sendMessage(t);
    setDraft('');
  };

  return (
    <View style={styles.fill}>
      <SafeAreaView style={styles.fill} edges={['top', 'left', 'right']}>
        <View style={styles.header}>
          <Emblem size={40} />
          <View style={{ flex: 1 }}>
            <AppText variant="heading">{COMPANION_NAME}</AppText>
            <AppText variant="small" muted>AI companion · here to support your journey</AppText>
          </View>
        </View>

        <KeyboardAvoidingView style={styles.fill} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={90}>
          <ScrollView
            ref={scroll}
            contentContainerStyle={styles.thread}
            onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })}>
            {messages.map((m) => (
              <Bubble
                key={m.id}
                message={m}
                adjusted={adjusted.includes(m.id)}
                onGentle={() => {
                  setMood('tired');
                  setAdjusted((a) => [...a, m.id]);
                }}
              />
            ))}
          </ScrollView>

          <View style={styles.composer}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.sm, paddingHorizontal: spacing.lg }}>
              {quickReplies.map((q) => (
                <Chip key={q} label={q} onPress={() => send(q)} />
              ))}
            </ScrollView>
            <View style={styles.inputRow}>
              <TextInput
                value={draft}
                onChangeText={setDraft}
                onSubmitEditing={() => send(draft)}
                placeholder="Type how you feel…"
                placeholderTextColor={colors.textMuted}
                style={styles.input}
                returnKeyType="send"
              />
              <Pressable accessibilityRole="button" accessibilityLabel="Send" onPress={() => send(draft)} style={styles.send}>
                <Ionicons name="arrow-up" size={20} color="#120800" />
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

function Bubble({ message, adjusted, onGentle }: { message: ChatMessage; adjusted: boolean; onGentle: () => void }) {
  const mine = message.from === 'user';
  return (
    <View style={{ gap: spacing.sm, alignItems: mine ? 'flex-end' : 'flex-start' }}>
      <View style={[styles.bubble, mine ? styles.mine : styles.theirs]}>
        <AppText color={mine ? '#120800' : colors.text}>{message.text}</AppText>
      </View>
      {message.action === 'gentle-plan' ? (
        adjusted ? (
          <AppText variant="small" color={colors.accent}>✓ Today’s roadmap is now gentler. Have a look on Home.</AppText>
        ) : (
          <Button variant="secondary" label="Adjust my roadmap" onPress={onGentle} />
        )
      ) : null}
      {message.action === 'support' ? <View style={{ alignSelf: 'stretch' }}><SupportCard /></View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: '#100E0D' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  thread: { padding: spacing.xl, gap: spacing.lg, maxWidth: 560, width: '100%', alignSelf: 'center' },
  bubble: { maxWidth: '85%', paddingHorizontal: spacing.lg, paddingVertical: spacing.md, borderRadius: radius.lg },
  mine: { backgroundColor: palette.emberBright, borderBottomRightRadius: radius.sm },
  theirs: { backgroundColor: colors.surfaceRaised, borderBottomLeftRadius: radius.sm, borderWidth: 1, borderColor: colors.border },
  composer: { gap: spacing.sm, paddingVertical: spacing.md, borderTopWidth: 1, borderTopColor: colors.border },
  inputRow: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.lg, alignItems: 'center' },
  input: {
    flex: 1,
    minHeight: 46,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    color: colors.text,
    fontFamily: fonts.sansRegular,
    fontSize: 16,
  },
  send: { width: 46, height: 46, borderRadius: 23, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
});

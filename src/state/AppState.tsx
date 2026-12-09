import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import { openingMessage, replyTo, type ChatMessage } from '@/data/companion';
import { planFor, type Mood, type RoadmapTask, type TaskStatus } from '@/data/roadmaps';

export type Preferences = {
  goals: string[];
  spiritualReminders: boolean;
  faithContent: 'daily' | 'sometimes' | 'minimal';
  memoryConsent: boolean;
};

export type JournalEntry = { id: string; prompt: string; text: string; date: string };

type AppState = {
  onboarded: boolean;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
  prefs: Preferences;
  setPrefs: (p: Partial<Preferences>) => void;
  mood: Mood | null;
  setMood: (m: Mood) => void;
  tasks: RoadmapTask[];
  setTaskStatus: (id: string, status: TaskStatus) => void;
  messages: ChatMessage[];
  sendMessage: (text: string) => void;
  journal: JournalEntry[];
  addJournalEntry: (prompt: string, text: string) => void;
  /** What the companion remembers, if the user consented. */
  memories: string[];
  forget: (item: string) => void;
  forgetAll: () => void;
};

const Ctx = createContext<AppState | null>(null);

let nextId = 1;

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [onboarded, setOnboarded] = useState(false);
  const [prefs, setPrefsState] = useState<Preferences>({
    goals: [],
    spiritualReminders: true,
    faithContent: 'daily',
    memoryConsent: true,
  });
  const [mood, setMoodState] = useState<Mood | null>(null);
  const [tasks, setTasks] = useState<RoadmapTask[]>(planFor('okay'));
  const [messages, setMessages] = useState<ChatMessage[]>([openingMessage]);
  const [journal, setJournal] = useState<JournalEntry[]>([
    { id: 'j0', prompt: 'What small win am I proud of?', text: 'I went for a walk even though I didn’t want to.', date: 'Yesterday' },
  ]);
  const [forgotten, setForgotten] = useState<string[]>([]);

  const faithLabel = { daily: 'every day', sometimes: 'sometimes', minimal: 'lightly' }[prefs.faithContent];
  const allMemories = prefs.memoryConsent
    ? [
        ...prefs.goals.map((g) => `Goal: ${g}`),
        `Likes faith content ${faithLabel}`,
        ...(mood ? [`Felt ${mood} at today’s check-in`] : []),
      ]
    : [];
  const memories = allMemories.filter((m) => !forgotten.includes(m));

  const value = useMemo<AppState>(
    () => ({
      onboarded,
      completeOnboarding: () => setOnboarded(true),
      resetOnboarding: () => {
        setOnboarded(false);
        setMoodState(null);
        setTasks(planFor('okay'));
        setMessages([openingMessage]);
      },
      prefs,
      setPrefs: (p) => setPrefsState((cur) => ({ ...cur, ...p })),
      mood,
      setMood: (m) => {
        setMoodState(m);
        setTasks(planFor(m));
      },
      tasks,
      setTaskStatus: (id, status) =>
        setTasks((cur) => cur.map((t) => (t.id === id ? { ...t, status } : t))),
      messages,
      sendMessage: (text) => {
        const user: ChatMessage = { id: `m${nextId++}`, from: 'user', text };
        const reply: ChatMessage = { id: `m${nextId++}`, ...replyTo(text) };
        setMessages((cur) => [...cur, user]);
        setTimeout(() => setMessages((cur) => [...cur, reply]), 700);
      },
      journal,
      addJournalEntry: (prompt, text) =>
        setJournal((cur) => [{ id: `j${nextId++}`, prompt, text, date: 'Today' }, ...cur]),
      memories,
      forget: (item) => setForgotten((cur) => [...cur, item]),
      forgetAll: () => setForgotten(allMemories),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [onboarded, prefs, mood, tasks, messages, journal, forgotten],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useApp must be used inside AppStateProvider');
  return ctx;
}

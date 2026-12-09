import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import { openingMessage, replyTo, type ChatMessage } from '@/data/companion';
import { planFor, type Mood, type RoadmapTask, type TaskStatus } from '@/data/roadmaps';

export type Preferences = {
  goals: string[];
  spiritualReminders: boolean;
  faithContent: 'daily' | 'sometimes' | 'minimal';
  memoryConsent: boolean;
};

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
    }),
    [onboarded, prefs, mood, tasks, messages],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useApp must be used inside AppStateProvider');
  return ctx;
}

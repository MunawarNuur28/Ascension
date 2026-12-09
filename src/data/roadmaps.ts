/**
 * Sample roadmaps that adapt to how the user feels.
 * Fictional prototype content; all religious, clinical and fitness guidance needs review.
 */
import type { PillarKey } from '@/theme/tokens';

export type Mood = 'strong' | 'okay' | 'tired' | 'struggling';

export type TaskStatus = 'todo' | 'done' | 'skipped' | 'later';

export type RoadmapTask = {
  id: string;
  pillar: PillarKey;
  title: string;
  detail: string;
  minutes: number;
  status: TaskStatus;
};

type Template = Omit<RoadmapTask, 'status'>;

export const moods: { key: Mood; label: string; icon: string; hint: string }[] = [
  { key: 'strong', label: 'Strong', icon: 'flash-outline', hint: 'Ready for a challenge' },
  { key: 'okay', label: 'Okay', icon: 'partly-sunny-outline', hint: 'Steady today' },
  { key: 'tired', label: 'Tired', icon: 'cloudy-night-outline', hint: 'Low on energy' },
  { key: 'struggling', label: 'Struggling', icon: 'rainy-outline', hint: 'Finding it hard' },
];

const plans: Record<Mood, Template[]> = {
  strong: [
    { id: 's1', pillar: 'soul', title: 'Reflect on Surah Ash-Sharh', detail: 'Read and sit with its meaning for ten minutes.', minutes: 10 },
    { id: 's2', pillar: 'mind', title: 'Set an intention', detail: 'What would make this week feel meaningful?', minutes: 10 },
    { id: 's3', pillar: 'body', title: 'Lower Body Burn', detail: 'A 30-minute strength session, at home or in the gym.', minutes: 30 },
  ],
  okay: [
    { id: 'o1', pillar: 'soul', title: 'Read a reflection', detail: 'Five quiet minutes with today’s verse.', minutes: 5 },
    { id: 'o2', pillar: 'mind', title: 'Journal', detail: 'What do I need right now?', minutes: 10 },
    { id: 'o3', pillar: 'body', title: 'Take a walk', detail: 'A 15-minute walk, at your own pace.', minutes: 15 },
  ],
  tired: [
    { id: 't1', pillar: 'soul', title: 'A short dua', detail: 'One minute of quiet. No pressure for more.', minutes: 2 },
    { id: 't2', pillar: 'body', title: 'Gentle stretch', detail: 'Ten minutes of slow movement, or simply rest.', minutes: 10 },
    { id: 't3', pillar: 'body', title: 'A nourishing meal', detail: 'Something warm and simple. You deserve care.', minutes: 20 },
  ],
  struggling: [
    { id: 'g1', pillar: 'mind', title: 'Breathe for a minute', detail: 'In for four, out for six. Just one minute.', minutes: 1 },
    { id: 'g2', pillar: 'soul', title: 'One small act of care', detail: 'A glass of water, fresh air, or a message to someone you trust.', minutes: 5 },
  ],
};

export function planFor(mood: Mood): RoadmapTask[] {
  return plans[mood].map((t) => ({ ...t, status: 'todo' }));
}

export const goalOptions = [
  'Feel closer to Allah',
  'Build healthy habits',
  'Get stronger and fitter',
  'Heal after a hard season',
  'Grow in confidence',
  'Find direction and purpose',
];

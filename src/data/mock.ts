/**
 * Fictional sample content for the prototype only.
 * Religious, clinical and fitness content must be reviewed before release.
 */
import type { PillarKey } from '@/theme/tokens';

export const user = {
  firstName: 'Amira',
  journeyStage: 2, // 1 Awaken … 5 Ascend
};

export const journeyStages = [
  { id: 1, name: 'Awaken', purpose: 'Understand current circumstances and needs.' },
  { id: 2, name: 'Reconnect', purpose: 'Rediscover faith, purpose and self-worth.' },
  { id: 3, name: 'Rebuild', purpose: 'Establish manageable physical and emotional foundations.' },
  { id: 4, name: 'Strengthen', purpose: 'Develop confidence, consistency and resilience.' },
  { id: 5, name: 'Ascend', purpose: 'Sustain growth and live with greater purpose.' },
];

export const todaysReflection = {
  text: 'With hardship comes ease.',
  source: "Qur'an 94:6",
};

export type RoadmapTask = {
  id: string;
  pillar: PillarKey;
  title: string;
  detail: string;
  minutes: number;
};

export const todaysRoadmap: RoadmapTask[] = [
  { id: 't1', pillar: 'soul', title: 'Read a reflection', detail: 'Five quiet minutes with today’s verse.', minutes: 5 },
  { id: 't2', pillar: 'mind', title: 'Journal', detail: 'What do I need right now?', minutes: 10 },
  { id: 't3', pillar: 'body', title: 'Take a walk', detail: 'A 15-minute walk, at your own pace.', minutes: 15 },
];

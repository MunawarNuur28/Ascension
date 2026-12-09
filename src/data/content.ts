/**
 * Sample pillar content for the prototype.
 * Verse translations are common English renderings and must be checked by a qualified
 * scholar before release. Workouts, classes and nutrition need qualified review too.
 */
export const reflections = [
  { id: 'r1', theme: 'Hope', text: 'So surely with hardship comes ease.', source: "Qur'an 94:5" },
  { id: 'r2', theme: 'Sabr', text: 'Seek help through patience and prayer.', source: "Qur'an 2:153" },
  { id: 'r3', theme: 'Peace', text: 'Verily, in the remembrance of Allah do hearts find rest.', source: "Qur'an 13:28" },
  { id: 'r4', theme: 'Tawakkul', text: 'And whoever relies upon Allah, He is sufficient for them.', source: "Qur'an 65:3" },
  { id: 'r5', theme: 'Strength', text: 'Allah does not burden a soul beyond what it can bear.', source: "Qur'an 2:286" },
];

export const soulThemes = ['Gratitude', 'Sabr', 'Tawakkul', 'Purpose', 'Dua', 'Ramadan'];

export const journalPrompts = [
  'What do I need right now?',
  'What is one thing I’m grateful for today?',
  'When did I feel most like myself this week?',
  'What would I say to a friend feeling the way I do?',
  'What small win am I proud of?',
];

export const mindTopics = [
  { icon: 'heart-outline', title: 'Self-worth', detail: 'Your value isn’t earned by productivity.' },
  { icon: 'sunny-outline', title: 'Confidence', detail: 'Small promises kept to yourself.' },
  { icon: 'leaf-outline', title: 'Emotional wellbeing', detail: 'Naming feelings without judgement.' },
  { icon: 'repeat-outline', title: 'Healthy habits', detail: 'Tiny routines that stick.' },
] as const;

export const signatureWorkouts = [
  { id: 'w1', name: 'Calorie Massacre', focus: 'Full-body HIIT', minutes: 30, level: 'Hard' },
  { id: 'w2', name: 'Lower Body Burn', focus: 'Glutes and legs', minutes: 35, level: 'Medium' },
  { id: 'w3', name: 'Upper Body Build', focus: 'Arms, back and shoulders', minutes: 30, level: 'Medium' },
  { id: 'w4', name: 'Armageddon', focus: 'Conditioning finisher', minutes: 20, level: 'Hard' },
  { id: 'w5', name: 'Deep Core', focus: 'Core and stability', minutes: 15, level: 'Gentle' },
];

export const programmes = [
  { id: 'p1', name: 'Rise Again', weeks: 4, detail: 'For starting from zero, gently.' },
  { id: 'p2', name: 'The Comeback', weeks: 6, detail: 'Rebuilding after a break or a hard season.' },
  { id: 'p3', name: 'Unbreakable', weeks: 8, detail: 'Strength and resilience, body and mind.' },
  { id: 'p4', name: 'Reclaim Yourself', weeks: 6, detail: 'Confidence through consistency.' },
  { id: 'p5', name: 'The Ascension Project', weeks: 12, detail: 'The full soul, mind and body transformation.' },
];

export const liveClasses = [
  { id: 'l1', day: 'Mon', time: '7:00 PM', name: 'Lower Body Burn', type: 'Live' },
  { id: 'l2', day: 'Wed', time: '7:00 PM', name: 'Deep Core', type: 'Live' },
  { id: 'l3', day: 'Sat', time: '10:00 AM', name: 'Sisters’ Strength', type: 'In person' },
];

export const nutritionTips = [
  { title: 'Nourish, don’t punish', detail: 'Regular balanced meals with protein, colour and slow carbs.' },
  { title: 'Hydrate', detail: 'Keep water close, especially on training days.' },
  { title: 'Suhoor and iftar', detail: 'Ramadan meal guidance will live here.' },
];

export const milestones = [
  { id: 'm1', title: 'Completed onboarding', detail: 'You began. That’s the hardest step.', done: true },
  { id: 'm2', title: 'First full roadmap day', detail: 'All steps done or kindly skipped.', done: true },
  { id: 'm3', title: 'Seven check-ins', detail: 'Showing up for yourself, honestly.', done: false },
  { id: 'm4', title: 'First programme week', detail: 'One week of Rise Again.', done: false },
];

export const nonScaleWins = ['Slept better', 'Walked every day this week', 'Prayed on time more often', 'Felt calmer'];

export const weekActivity = [
  { day: 'M', soul: 1, mind: 1, body: 1 },
  { day: 'T', soul: 1, mind: 0, body: 1 },
  { day: 'W', soul: 1, mind: 1, body: 0 },
  { day: 'T', soul: 0, mind: 1, body: 1 },
  { day: 'F', soul: 1, mind: 1, body: 1 },
  { day: 'S', soul: 1, mind: 0, body: 0 },
  { day: 'S', soul: 0, mind: 0, body: 0 },
];

export const plans = [
  { id: 'digital', name: 'Digital', price: '£19.99', perks: ['Daily roadmap', 'AI companion', 'Workout library', 'Journal and reflections'] },
  { id: 'live', name: 'Live', price: '£65', perks: ['Everything in Digital', 'Live classes', 'Monthly group check-in'] },
  { id: 'elite', name: 'Elite', price: '£149.99', perks: ['Everything in Live', '1:1 coaching with the founder', 'Personal programme'] },
];

/**
 * Scripted companion replies for the prototype. No live AI is used.
 * The real companion will use a reviewed source library, safety checks and consent-based memory.
 */
export const COMPANION_NAME = 'Noor'; // working name; founder to confirm

export type ChatMessage = {
  id: string;
  from: 'user' | 'companion';
  text: string;
  action?: 'gentle-plan' | 'support';
};

export const openingMessage: ChatMessage = {
  id: 'c0',
  from: 'companion',
  text: `Assalamu alaikum. I’m ${COMPANION_NAME}, your AI companion. How are you really feeling today?`,
};

const crisisWords = ['hurt myself', 'kill myself', 'end it', 'suicide', 'not safe', 'want to die', 'self harm', 'self-harm'];

export function isCrisis(text: string) {
  const t = text.toLowerCase();
  return crisisWords.some((w) => t.includes(w));
}

export function replyTo(text: string): Omit<ChatMessage, 'id'> {
  const t = text.toLowerCase();
  if (isCrisis(t)) {
    return {
      from: 'companion',
      text: 'Thank you for telling me. Your safety matters more than anything else right now, and you deserve real support from a person. Please reach out now.',
      action: 'support',
    };
  }
  if (/(lost|behind|everyone|compare|stuck)/.test(t)) {
    return {
      from: 'companion',
      text: 'It can be painful watching others move forward. Your worth isn’t measured by how your life compares to theirs. Would a gentler plan help today? You can choose what feels manageable.',
      action: 'gentle-plan',
    };
  }
  if (/(tired|exhausted|no energy|don.?t feel like|can.?t be bothered)/.test(t)) {
    return {
      from: 'companion',
      text: 'Rest is part of growth too. Shall I swap today’s plan for something lighter, like a short walk, a warm meal or a moment of quiet?',
      action: 'gentle-plan',
    };
  }
  if (/(good|great|strong|motivated|ready)/.test(t)) {
    return {
      from: 'companion',
      text: 'I love that energy. Alhamdulillah. Want to take on something a little more challenging today? Lower Body Burn is waiting for you.',
    };
  }
  return {
    from: 'companion',
    text: 'I hear you. Thank you for sharing that with me. What would feel like one small act of care for yourself right now?',
  };
}

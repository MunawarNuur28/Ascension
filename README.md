# Amal

_Working name, previously ASCENSION._

Holistic wellbeing app for women, rooted in Islamic principles. **Soul. Mind. Body.**

This repo is the clickable prototype, built with Expo (React Native + TypeScript) so it runs on iPhone, Android and web from one codebase and can grow into the MVP. It uses fictional sample data only: no live AI, payments or real user data yet.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with the **Expo Go** app on your phone, or press `w` to open it in a browser.

## Structure

- `src/app/` – screens (Expo Router). `(tabs)/` holds Home, Journey, Companion, Progress and Profile; `design.tsx` shows the design system.
- `src/components/` – shared UI (text, buttons, cards, pillar tags, emblem).
- `src/theme/tokens.ts` – colours, type, spacing and the Soul / Mind / Body pillars.
- `src/data/mock.ts` – fictional sample content.

## Prototype plan

1. Set up project and design system ✅ (fonts: Great Vibes script, Cormorant Garamond serif, Jost sans)
2. Core journey: onboarding, daily roadmap, mood check-in, companion chat, crisis-support path ✅
3. Soul, Mind and Body sections, Progress, Profile and privacy settings, membership mockup, founder studio ✅
4. Test on phones with beta clients and write the MVP plan

The emblem is a placeholder; swap in the founder-supplied logo. All religious, clinical and fitness content needs qualified review before release.

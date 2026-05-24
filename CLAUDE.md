# Pet App

Korean self-care + step tracking character app built with React Native + Expo.

## Tech Stack
- React Native + Expo SDK 56 (Expo Router file-based routing)
- TypeScript (strict mode)
- NativeWind v4 (Tailwind CSS)
- Zustand + MMKV persistence
- TanStack Query v5
- Supabase (auth, Postgres)
- react-native-svg (character rendering)
- Reanimated 3 (animations)

## Project Structure
- `src/app/` — Expo Router routes (tabs: home, diary, collection, profile; onboarding flow)
- `src/components/` — character/ (SVG rendering), widgets/ (StepGauge, MoodPicker, etc.), ui/
- `src/stores/` — Zustand stores (character, step, diary, collection)
- `src/lib/` — business logic (character-logic, health, korean-items, unlock-conditions, supabase, storage)
- `src/types/` — TypeScript type definitions
- `supabase/migrations/` — SQL schema with RLS

## Commands
- `npm start` — Start Expo dev server
- `npx tsc --noEmit` — Type check
- `npx expo lint` — Lint

## Key Architecture
- Character is composited from SVG layers (base → outfit → expression → hat)
- Steps sync from HealthKit/Health Connect via expo-health (mock in dev)
- All state persisted via Zustand + MMKV
- 6,000 step daily goal, 100 steps = 1 acorn currency

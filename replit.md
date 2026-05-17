# OSRS Hangman

A native mobile Hangman game built with Expo, fully Old School RuneScape themed. Players guess OSRS-related words and level up using the real OSRS XP curve, with their hangman figure wearing armour that upgrades as they progress from Bronze to Masori (level 99).

## Run & Operate

- `pnpm --filter @workspace/osrs-hangman run dev` — run the Expo dev server
- `pnpm run typecheck` — full typecheck across all packages
- Required: scan QR code in Replit URL bar to test on device via Expo Go

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Mobile: Expo SDK 54 + Expo Router (file-based routing)
- State: AsyncStorage for persistent progress (no backend needed)
- Fonts: Inter via @expo-google-fonts/inter

## Where things live

- `artifacts/osrs-hangman/` — the Expo mobile app
- `artifacts/osrs-hangman/app/(tabs)/index.tsx` — main game screen
- `artifacts/osrs-hangman/components/HangmanFigure.tsx` — gallows + armour figure
- `artifacts/osrs-hangman/components/Keyboard.tsx` — circular letter buttons
- `artifacts/osrs-hangman/constants/words.ts` — 120+ OSRS words with hints
- `artifacts/osrs-hangman/constants/xp.ts` — OSRS XP table (scaled: lv99 ≈ 1000 correct answers)

## Architecture decisions

- Frontend-only app (no backend). AsyncStorage saves level/XP/win/loss across sessions.
- OSRS XP table scaled by ÷130.34 so level 99 requires ~100,000 XP (~1000 correct answers at 100 XP each). Strictly increasing so level 1 starts at 0 XP with no premature leveling.
- Armour tiers: 15 tiers (Bronze → Iron → Steel → Black → Mithril → Adamant → Rune → Dragon → Barrows → Bandos → Torva → Justiciar → Inquisitor → Crystal → Masori) unlocked at specific levels.
- Hangman pieces added head-to-toe: Helm → Body → Legs → Gloves → Boots → Weapon (6 wrong guesses).
- QWERTY-layout keyboard: unguessed = dark circle, correct = green circle, wrong = crossed-out red circle.

## Product

Players guess hidden OSRS words (armour, bosses, skills, locations, items). Each correct answer awards 100 XP. Wrong answers (max 6) add armour pieces to the hanging figure. The figure's armour color matches the player's current level tier. Progress persists via AsyncStorage. 120+ words across categories: Armour, Barrows, Weapons, Bosses, Raids, Skills, Locations, Monsters, NPCs, Minigames.

## User preferences

- Old School RuneScape theme throughout
- Armour from https://oldschool.runescape.wiki/w/Armour/Melee_armour as reference
- OSRS level-up system (1-99), ~1000 correct answers to reach level 99
- Hangman: gallows always visible, 6 armour pieces added head-to-toe on wrong guesses
- Keyboard as circles, crossed out (not color-changed) on wrong guess
- No armor roadmap, no armor count display, no "safe" button
- Fits on mobile screen without scrolling

## Gotchas

- XP_TABLE is computed at runtime (once, on import) — not precomputed. Fast enough.
- Use `restart_workflow` tool to restart the Expo dev server — never run `npx expo start` directly.
- AsyncStorage key: `osrs_hangman_progress` — clear this to reset a player's progress.

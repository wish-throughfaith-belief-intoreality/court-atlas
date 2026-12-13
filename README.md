# Court Atlas

A laptop web app for learning basketball coaching, from the basics to complex concepts, with spaced retrieval. Built from the Court Atlas blueprint (build step 2: the plain review loop plus a practice builder, before the explorable world).

## Run it

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev        # open the printed http://localhost:5173 link
```

To install it as an offline app: `npm run build && npm run preview`, open the link in Chrome or Edge, then use the install icon in the address bar.

Your data lives in the browser (IndexedDB) on that laptop. Use **Settings → Export everything** now and then; clearing browser data would erase it.

## What is in this slice

| Screen | What it does |
| --- | --- |
| Today | Starts a ~10 minute session (warm-up recalls, then one new place) or a two-minute warm-up only. Weekly target ring, no streaks. |
| Session | Guess-first for new places, short teaching steps, then recall. Hint ladder (Alt+H) whose rung sets the FSRS rating. Keyboard: Enter, Alt+H, 1/2/3, Y/N. Swish sound and animation on unaided correct recalls only. |
| Atlas | The 12 Spine stops in 7 regions, with level (0 to 5), glow (current retrievability), locks, scouting of locked places, and card editing. |
| Practice | Build a practice plan from segments (drill, type, minutes, cues, place). Rule-based questions from the Learning science stops. Marking a plan as run logs it toward level 4. |
| Journal | This week's recalls by rating, misconceptions from missed guesses, court log. |
| Settings | Export/import, target recall rate, caps, weekly target, sound. |

## How it decides things

- **Scheduling:** [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) (MIT), `request_retention` 0.9 by default.
- **Hint rung → rating:** rung 0 correct = Good (or Easy), rung 1–2 = Hard, rung 3–4 or missed = Again. A starting guess to tune from your logs. See `src/core/rating.ts`.
- **Levels:** `src/core/mastery.ts`. 1 Spotted = a guess or review; 2 Recalled = correct after a 20h+ gap; 3 Fluent = every card's stability ≥ 21 days and last answer unaided; 4 Applied = fluent plus a logged real use. Levels never drop; glow does. Dials live in `MASTERY_RULES`.
- **Unlocking:** a place opens when every prerequisite is at level 2. Locked places can always be scouted.
- **Warm-up:** due cards, lowest retrievability first, regions interleaved, capped per session and per day.

## Code map

```
src/core   pure logic + tests (rating, mastery, queue, plan checks)
src/db     Dexie database, seed content, repository (FSRS calls, export/import)
src/ui     React screens
```

`npm test` runs the unit tests. Storage is IndexedDB via Dexie (Apache-2.0) rather than the blueprint's sqlite-wasm/OPFS, because it needs no special server headers; tables follow the blueprint's data model.

## Seed content

`src/db/seed.ts` holds the 12 Spine places with three cue cards each. Claude drafted them; papers named in source notes are cited from memory and should be checked. Edit cards in the Atlas.

## Next build steps (from the blueprint)

3. World map (PixiJS) with fog, levels and glow
4. Tutor server for Claude (guess-first, hints, authoring, practice-plan questions)
5. Court and film: drill cards, rep planner, freeze-frame clips
6. Teach-back for level 5

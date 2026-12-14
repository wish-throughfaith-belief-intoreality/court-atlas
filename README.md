# Court Atlas

A laptop web app for learning to coach basketball. It is a course: **modules** built from real, cited sources, split into **lessons**, each module ending in a scored **test** you work toward. The Floor, an animated court, is built into lessons and into questions where you place a defender.

## Run it

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/wish-throughfaith-belief-intoreality/court-atlas.git
cd court-atlas
npm install
npm run dev        # open the printed http://localhost:5173 link
```

Already cloned? `git pull && npm install && npm run dev`.

Your progress lives in the browser (IndexedDB) on that laptop. Use **Settings → Export** now and then; clearing browser data would erase it.

## How the course works

- **Module → lessons → test.** Each lesson has an objective, sources to read first, key ideas, optional scenes on The Floor, quick check questions, and sometimes a "Coach it" task for real practice.
- **Every key idea is labelled**: *rule* (from a rule book), *coaching convention* (what experienced coaches teach), *research* (from a study), or *contested* (sources disagree or the evidence is weak). Each one links its source.
- **Tests**: about 12 questions; 80% passes. Multiple choice, short answers you mark against a model answer, and placement questions where you tap the court and are scored on distance in metres.
- **Levels**: 0 Not started, 1 Studied (all lessons done), 2 Passed, 3 Fluent (passed again 7+ days after the first pass), 4 Applied (fluent plus a Coach it log).
- **Review**: check and test questions you've met come back on a spaced schedule ([ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs), MIT).

## Modules so far

| # | Module | Region |
| --- | --- | --- |
| 1 | Footwork foundations | Fundamentals |
| 2 | How players learn skills | Learning science |
| 3 | On-ball and help-side defense (The Floor) | Defense |
| 4 | Shooting form and its mechanics | Fundamentals |
| 5 | Ball handling and finishing | Fundamentals |
| 6 | Passing and catching | Fundamentals |
| 7 | Spacing and the court (The Floor) | Offense |
| 8 | The pick-and-roll, read from both sides (The Floor) | Offense |
| 9 | Drill types and when each fits | Drills and practice |
| 10 | Building a practice | Drills and practice |

Planned modules appear on the course map as "being written".

## Code map

```
src/course          types, module list, content validation test
src/course/modules  one file per module (sources, lessons, test)
src/core            levels, scoring, retake timing, FSRS rating (pure, tested)
src/db              Dexie database and repository
src/floor           The Floor engine (shadow DOM) and React wrapper
src/ui              course map, module, lesson, test, review, progress, settings
```

`npm test` runs the logic tests and validates every module (sources have links and dates, ids are unique, every lesson is tested).

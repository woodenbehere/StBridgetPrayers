# Changes

Newest first. Each version matches the footer and the cache name in sw.js.

## v25 — 2026-12-27

- An update to this app no longer clears the other Parden apps' offline copies. All the apps share one address (woodenbehere.github.io) and so one set of caches; the service worker now clears only this app's own old caches.

## v24 — 2026-12-25

- Restoring a backup now shows what's in the file beside what's on the phone, and asks before replacing anything (with an offer to save a backup first). Backups now include the theme, language and text size.
- Days in a row and "A Year Unbroken" count only days prayed on their own day; made-up days still count toward everything else.
- The Shroud and Latin achievements wait until their sheet is closed instead of covering it.
- Clear history and Forgot PIN also clear today's taps and progress.
- Morning Offering goes by when the day's prayers were begun (the first icon tapped).
- Coming back to the app keeps the month you were looking at, unless you were away over two minutes or the day changed.
- After the calendar has ended, finishing the day's prayers makes up the earliest missed day.
- The crown says "Leap year: ends a day early" in the twelfth month of a year with a 29 February.
- The PIN screen says the prayers aren't encrypted.
- Achievement numbers are worked out once per redraw; leftover code and styles removed; small-screen and reduced-motion styles moved to the stylesheets they belong to.

## v23 — 2026-12-24

- Added the Code Compendium at `compendium/`: 17 chapters, every file explained, 11 live examples, screenshots with sample history, and a list of problems found (not yet fixed). The app's service worker now leaves `compendium/` alone; the app itself is otherwise unchanged.

## v22 — 2026-12-24

- The code is now organised into small files under `src/` (35 script files, 11 stylesheets) with a build, code map, lint, smoke test and a GitHub check. The built app is identical to v21 apart from the version number.

## v21 — 2026-12-18

- Controller ✕ opens the prayer you're on; prayers fill the whole screen

## v20 — 2026-12-14

- Sturdier controller scrolling, D-pad up/down also scrolls

## v19 — 2026-12-14

- Right stick on a game controller scrolls long prayers

## v18 — 2026-12-14

- Circle on a game controller goes back one prayer

## v17 — 2026-12-14

- PlayStation controller support (X = next prayer, D-pad left = back)

## v16 — 2026-12-13

- Pick up where I left off when reopening today's prayers

## v15 — 2026-12-13

- Twelfth Prayer renamed 'Mirror of Truth'

## v14 — 2026-12-13

- Tenth Prayer renamed 'Head to Foot'

## v13 — 2026-12-13

- Ninth Prayer renamed 'My God, My God...'

## v12 — 2026-12-13

- Second Prayer renamed 'Furious Lions'

## v11 — 2026-12-13

- Remove the 'Tap each icon as you pray' hint

## v10 — 2026-12-13

- Remove the 'Our Father - Hail Mary' rubric line (icons show it now)

## v9 — 2026-12-13

- Names for the one-year prayers (English and Latin)

## v8 — 2026-12-10

- Swipeable prayers with icon rows (Our Father, Hail Mary, prayer motif)

## v7 — 2026-12-06

- Achievements (39 gold medals in 7 categories)

## v6 — 2026-11-23

- Prayers start collapsed; finished prayers turn crimson, reset daily

## v5 — 2026-11-19

- Wounds on the arms of the Shroud

## v4 — 2026-11-19

- The 5,475 Wounds / 7 Bloodsheds on the Shroud

## v3 — 2026-11-18

- 5,475 with a comma in St. Bridget's story

## v2 — 2026-11-14

- A / A text size buttons in the prayer sheet

## v1 — 2026-11-13

- One-year and twelve-year devotions

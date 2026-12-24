---
title: Settings and the saved state
summary: The two devotions, small helpers, and loading what's saved on the phone.
---
See [[saved-data]].

@@ ^
**`KINDS`**: the two devotions and everything that differs between them besides the words: how many years, how many prayers a day, and the labels for the eyebrow line, the Start button and the history chips.

| | `one` | `twelve` |
|---|---|---|
| years | 1 | 12 |
| prayers a day | 15 | 7 |
| Start button | Start a New Year | Begin 12 Years |

@@ YEAR_DAYS
**`YEAR_DAYS = 365`**: every year of a devotion is 365 days, leap year or not. That keeps the arithmetic simple (twelve years is always 4,380 days) and matches the 5,475 = 15 × 365 of the devotion. See [[days-and-dates]] for what this means in a leap year.

@@ LS_KEY
The storage keys. Everything the app saves is under names starting `stbridget-`.

@@ $
**Small helpers** used everywhere: `$("id")` finds an element by its id; [[esc]] makes text safe to put into HTML (so an intention containing `<` can't break the page); [[uidGen]] makes a unique id from the time and a random part; [[nf]] formats a number with the phone's separators (5,475).

@@ blankState
**An empty state**: no devotions, none chosen, the one-year devotion first, an empty journal.

@@ state
**Loading.** `state` starts empty, then whatever is saved under `stbridget-data` is read and laid over it (`Object.assign`), so a backup from an older version, which lacks a newer field, still gets that field's default. Anything that isn't a valid save (no `commitments` list) is ignored rather than breaking the app.

@@ kind
**`kind`**: the devotion on screen, `"one"` or `"twelve"`. It opens on `defaultKind`, the last one chosen, which is how the app remembers your devotion between visits.

@@ save
**`save()`** stamps the time and writes everything back to the phone's storage. If storage is full or blocked (a private window), it fails quietly rather than stopping the app.

@@ current
**`current()`**: the devotion being shown, the one `state.current` names for the current `kind`, or `null` if none has been begun.

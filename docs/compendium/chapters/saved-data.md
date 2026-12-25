---
title: The saved data
summary: Everything the app remembers, where it's kept, and the shape of one devotion.
---
Everything the app knows about your prayers is in one object, `state`, saved on the phone under the name `stbridget-data`. There is no server: uninstall the app or clear the browser's data without a backup, and it's gone. That's also why nothing personal ever goes into the app's code or onto GitHub.

## The storage keys

| Key | What's in it |
|---|---|
| `stbridget-data` | `state`: every devotion, the journal, the achievements. Saved by [[save]] after every change. |
| `stbridget-pin` | The PIN's salt and hash (never the PIN itself): [[pin-backup-offline]]. |
| `stbridget-theme` | Auto, Light or Dark. |
| `stbridget-data-lang` | English or Latin for the prayers. |
| `stbridget-data-size` | The text size step (a / A). |
| `stbridget-data-beads` | Today's taps in the icon rows (and when the first was tapped), so closing the app doesn't lose your place. |
| `stbridget-data-progress` | Today's furthest prayer opened, for the crimson colouring. |

The last two are only for today: on a new day they start again by themselves.

## One devotion

Each devotion you begin is a **commitment**:

```js
{
  id: "mi4x2a9kq3",          // made by uidGen()
  kind: "one",               // or "twelve"
  intention: "For my family",
  start: "2026-08-26T19:02:11.000Z",   // day 0 is this calendar day
  createdAt: 1787785331000,
  prayed:      { 0: "2026-08-26T19:05…", 1: "2026-08-27T07:40…", … },
  madeUp:      { 17: true },              // day 17 was marked later
  begun:       { 1: "2026-08-27T06:52…" }, // when a day's first icon was tapped
  reflections: { 3: { text: "…", updatedAt: "…" } },
  completedAt: null                       // set when the last day is marked
}
```

Days are **numbers** counted from the day it was begun (see [[days-and-dates]]). `prayed` holds only the days that are prayed, each with the moment it was marked. So "how many days prayed" is just the number of keys ([[count]]), and an unmarked day is simply absent. `begun` is there only for days whose prayers were tapped through in the sheet, for Morning Offering.

## The whole state

| Field | What it is |
|---|---|
| `commitments` | Every devotion ever begun, of both kinds, in the order begun. Old ones stay for the History card. |
| `current` | `{ one: id, twelve: id }`: which devotion of each kind is on show. |
| `defaultKind` | The kind last chosen, so the app opens on it. |
| `journal` | Intentions saved for later ([[src/js/app/0920-intentions-journal.js]]). |
| `ach` | Achievement id → the date it was earned. |
| `achInit` | Whether the first, quiet achievement check has been done ([[checkAch]]). |
| `flags` | Things history can't show: whether you've prayed in Latin, opened the Shroud. |
| `updatedAt` | When it was last saved. |

[[src/types/app.d.ts]] describes all of this for VS Code, so typing `c.` after a commitment lists its fields.

## Loading safely

When the app starts, it lays whatever was saved over an empty state (`Object.assign`). A save from an older version that lacks a newer field (`journal`, `ach`, `flags`) gets that field's empty default, and a save that isn't the app's at all is ignored. Nothing is ever migrated in place, so old backups keep working.

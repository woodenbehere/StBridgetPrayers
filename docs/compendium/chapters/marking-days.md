---
title: Marking, making up and unmarking days
summary: What happens when a bead is tapped, the rules for missed days, and what's noticed when a year or a devotion is complete.
shots: 390-light-4-day
---
## Tapping a bead

[[onBead]] decides by what the bead is:

| Bead | What a tap does |
|---|---|
| **today**, not prayed | marks it prayed at once ([[markToday]]): "Day 47 prayed. God bless you." |
| **prayed** | a pop-up: when it was prayed, or which day it was for and when it was made up; its reflection, or **Add reflection**; and **Unmark** |
| **missed** | asks whether to mark it as made up |
| **ahead** | says it's still to come |
| any, before a devotion is begun | opens "Begin a new year" |

Today is also marked from the prayer sheet: by its button at the end, or by itself when the last icon of the day is lit ([[allPrayed]]).

!shot 390-light-4-day | A prayed day's pop-up, with its reflection

## Making up a day

The twelve-year devotion asks that missed days be made up at the earliest opportunity, and the one-year devotion allows the same. A made-up day is marked with the time it was actually prayed and also listed in `madeUp`, so the bead shows a gold dashed edge and its pop-up can say which date it was for and when it was made up ("For Thu, Sep 10, 2026. Made up Sat, Sep 12, 2026 at 7:30 AM."). It counts like any other day: toward the total, the Shroud, the streak and the achievements.

The prayer sheet offers the earliest missed day directly once the calendar has ended, as **Mark Day 18 as made up**.

## Unmarking

A mistaken tap can be undone from the day's pop-up, with two taps so it can't happen by accident: **Unmark day**, then **Tap again to unmark**. The day's reflection is kept (it comes back if the day is marked again), and a devotion that was complete becomes incomplete again.

## The note about missed days

[[drawNote]] shows a gentle note when there are missed days: "Yesterday wasn't marked." or "3 days haven't been marked", always followed by "That's all right. Simply continue today…". It never counts a missed day as lost; the beads stay dashed until they're made up.

## When the calendar ends

A devotion's calendar ends after day 365 (or 4,380). If days are still missed, there's no today's bead any more; the note says how many remain and "There is no hurry", and each is made up by tapping its dashed bead.

## Completing

After each day is marked, [[afterMark]] checks what it completed:
- **the whole devotion**: `completedAt` is set, and **Deo gratias** opens with falling petals ([[celebrate]]);
- **a year of the twelve**: a toast and petals;
- anything else: just the toast.

A completed devotion stays in History, and a new one can be begun with **Start a New Year** or **Begin 12 Years** ([[openNew]]), optionally from an intention waiting in the journal.

---
title: Finished prayers turn crimson
summary: Today's furthest prayer, kept per devotion for today, and the colouring that follows from it.
shots: 390-light-5-prayers
---
A finished prayer's heading, badge and text turn crimson, so it's easy to see how far you've come. A prayer counts as finished when its icon row is full, or when you've opened a later prayer (you might be praying from the text and not tapping), or when today is marked prayed.

@@ ^
First, a stray piece of the swipe code: if the phone cancels a touch (a call comes in, say), the next-prayer box is put back where it was.

@@ PROG_KEY
**Today's furthest prayer**, saved under `stbridget-data-progress`. **`todayKey()`** names today as "2026-12-24" (without leading zeros; it's only ever compared with itself).

@@ getProgress
**`getProgress()`**: what's saved, if it's from today; a fresh record otherwise, so each new day starts with nothing crimson.

@@ reachedStep
**`reachedStep()`** and **`setReached(st)`**: the furthest step opened today for the devotion on screen. It only ever moves forward, so going back to reread an earlier prayer doesn't undo anything.

@@ applyProgress
**`applyProgress()`**: every prayer section gets the `done` class if today is marked, or it's before the furthest step opened, or its row is full ([[rowFull]]). The stylesheet does the rest ([[src/css/0050-sheets-and-prayers.css]]).

@@ "$('prayBody').addEventListener('click', e => {"
**Opening a prayer** (tapping its heading while it's closed) records it as reached and recolours at once.

@@ "e.target.id === 'sheetMark'"
**The buttons at the end of the sheet**: **I prayed today** marks today ([[markToday]]); **Mark Day 18 as made up** marks that day made up ([[makeUp]]); **Begin this devotion** closes the sheet and opens "Begin a new year". The sheet is redrawn in place, keeping its open sections and scroll.

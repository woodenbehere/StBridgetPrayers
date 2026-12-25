---
title: Marking days
summary: Tapping a bead: mark today, make up a missed day, see a prayed day, unmark it.
shots: 390-light-4-day
---
See [[marking-days]].

@@ ^
**`popupI`**: the day number of the pop-up that's open, so its buttons know which day they're about.

@@ reflOf
**`reflOf(c, i)`**: day `i`'s reflection, if it has any words. **`dayName`**: "Day 47", or "Day 1,412 · Year 4" for twelve years.

@@ afterMark
**`afterMark(c, i)`**, after any day is marked: if that was the last day, note when it was completed; save; redraw; make the bead glow (the `just` class). Then the moments worth more than a toast: the whole devotion complete opens **Deo gratias** with petals ([[celebrate]]); for twelve years, a year complete gets a toast and petals. It returns whether it did one of those, so the caller knows not to show its own toast on top.

@@ makeUp
**`makeUp(c, i)`**: marks a missed day as prayed now and records it in `madeUp`, then does [[afterMark]]. Used by the missed day's pop-up, by **Mark Day 18 as made up** in the prayer sheet, and by finishing the prayers after the calendar has ended ([[allPrayed]]).

@@ markToday
**`markToday(c)`**: marks today with the current time (and, in `begun`, when today's first icon was tapped, if it was: [[bdBegun]], for Morning Offering), unless it's already marked or the devotion's calendar has ended; turns the crown to today's month; and says "Day 47 prayed. God bless you." Called by tapping today's bead, by the mark button in the prayer sheet, and automatically when the last prayer of the day is swiped ([[allPrayed]]).

@@ onBead
**`onBead(i)`**, tapping a bead:
- **before any devotion**: opens "Begin a new year";
- **a prayed day**: a pop-up with when it was prayed ("Thu, Nov 26, 2026 at 8:12 PM"), or, if it was made up, which day it was for and when it was made up; and its reflection, or **Add reflection**;
- **today**: marks it at once;
- **a missed day**: asks whether to mark it made up;
- **a day still ahead**: just says so.

@@ "$('crown').addEventListener('click', e => {"
Taps on the crown find the bead they landed in (or open "Begin" if there's no devotion yet). Each bead can also be reached with the keyboard and pressed with Enter or Space.

@@ "$('missNo').onclick = () => hide('missOverlay');"
**Making up a missed day** ([[makeUp]]) marks it now and also records it in `madeUp`, so the bead shows a gold dashed edge and the pop-up can say when it was made up.

@@ "$('dayKeep').onclick = () => hide('dayOverlay');"
**Unmarking** takes two taps: the first changes the button to "Tap again to unmark", the second removes the day (and its made-up note and begun time; a reflection stays, and returns if the day is marked again). A devotion that was complete becomes incomplete again.

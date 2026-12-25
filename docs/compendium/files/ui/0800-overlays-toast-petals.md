---
title: Pop-ups, toasts, petals and the celebration
summary: The small pieces shared by every screen.
---
@@ ^
**`show(id)`** and **`hide(id)`**: every pop-up is a hidden `<div class="overlay">` in the page; these just unhide and hide it. Hiding also shows any achievement that was waiting for a sheet to close ([[flushAch]]).

@@ "document.querySelectorAll('.overlay').forEach(o =>"
**Closing**: tapping the dark backdrop around a pop-up closes it, and Escape closes every open pop-up (useful with a keyboard on a tablet). Both go through [[hide]], so a held achievement still appears afterwards.

@@ toastT
**`toast(msg)`**: a short message at the bottom for 3.4 seconds. There's only ever one: a new message replaces the old and restarts the clock. It's marked `role="status"`, so a screen reader reads it out.

@@ petals
**`petals()`**: 44 rose petals, a third crimson, a third light crimson and a third gold, each starting at a random place across the top with its own drift, spin, speed (3 to 6 seconds) and delay, then removed after 8 seconds. Nothing falls if the phone asks for reduced motion.

@@ celebrate
**`celebrate(c)`**: **Deo gratias**, when a devotion is complete: for one year, "You have prayed the fifteen prayers every day for a whole year: 5,475 Our Fathers and 5,475 Hail Marys, honoring each of Our Lord's wounds"; for twelve, the 30,660 "in honor of the Precious Blood". With petals. **Amen** closes it.

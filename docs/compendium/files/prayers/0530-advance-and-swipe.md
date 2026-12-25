---
title: Moving through the prayers
summary: setRow, finishing the day, stepping on and back, taps on icons, swipes, and the controller's step.
---
See [[swipe-and-controller]].

@@ ^
**`setRow(st, n)`**: set step `st` to `n` lit icons; every way of moving (a tap, a swipe, Prayed ›, the controller) ends here.
- The count is saved at once ([[bdSave]]), with the time of the day's first tap if this is it ([[bdBegun]]).
- The sheet is redrawn, keeping which sections are open and where it's scrolled, so nothing jumps.
- The icon just lit **pops**, and the phone gives a tiny buzz (8 ms) where it can.

@@ setRow / if (n === len && before < len) {
**A row just finished**: all its icons pop one after another (60 ms apart). If that was the last step of the day, [[allPrayed]]. Otherwise, after 0.45 s (time to see the pop), this section closes and the next one opens, scrolled to just under the header.

@@ allPrayed
**`allPrayed()`**: if today isn't marked yet, mark it ([[markToday]]) and redraw, which turns every prayer crimson and says "Day 47 prayed". After the calendar has ended, a whole day's prayers make up the earliest missed day instead ([[makeUp]]): "Day 18 marked as made up". Otherwise (today already marked, or nothing left to make up) a toast: "All the prayers are prayed. Thanks be to God."

@@ stepBead
**`stepBead(dir)`**: one step on (+1) or back (−1) from where you are. Going back from the first icon of a step crosses into the previous prayer: that one opens, this one closes, and the previous prayer is brought to the top. Back from the very first prayer does nothing; on past the end does nothing.

@@ "$('prayBody').addEventListener('click', e => {"
**Taps.** ‹ Back and Prayed › step. Tapping an icon adds the next one in that row, whichever icon is tapped; tapping the newest lit icon takes it back. (So the row always fills in order: you can't light the Hail Mary before the Our Father.)

@@ swipe
**Swipes** on the next-prayer box. A touch records where it started (unless it started on a button). Once the finger has moved 8 px, the direction is decided: mostly sideways is a swipe, mostly up or down is left to the page to scroll. While swiping, the box follows the finger at half the distance and fades a little.

@@ endSwipe
**`endSwipe()`**: the box springs back; if it moved 50 px or more, left goes on and right goes back.

@@ padStep
**`padStep(dir)`**, for the game controller: if the prayer you're on is closed, the first press only opens it ([[padReveal]]), so you see a prayer before it's counted. With every step done, ✕ presses the mark button. Otherwise it's the same as a swipe.

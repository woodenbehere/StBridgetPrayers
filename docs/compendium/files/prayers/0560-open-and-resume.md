---
title: Opening the sheet and picking up where you left off
summary: Redrawing in place, opening the sheet, resuming at your prayer, and lining a prayer up under the header.
shots: 390-light-5-prayers
---
See [[swipe-and-controller]].

@@ ^
**`redrawKeepingPlace()`**: redraws the sheet (after switching language, or marking a day) without losing your place: it notes which sections are open and how far down it's scrolled, redraws, and puts both back.

@@ openPrayers
**`openPrayers()`**: draws the sheet, shows it at the top, and then [[resumePlace]].

@@ resumePlace
**`resumePlace()`**, "pick up where I left off". When you close the prayers partway through (with ×, or by leaving or closing the app) and open them again:

| Today | Opens at |
|---|---|
| nothing prayed yet | the top, every section closed |
| partway through | the prayer you're on, opened, just under the header |
| every prayer said but today not marked | the mark button |
| already marked | the top |

Today's counts are saved on every tap ([[bdSave]]), so this works even after the app has been closed completely. (The `closest('li')` is a leftover from the Rosary app, where rows are list items; here the section itself is the target.)

@@ alignTo
**`alignTo(t)`**: scrolls so `t` sits 4 px under the sheet's header, jumping straight there (no smooth scroll). Near the end of the sheet there may not be enough below to scroll that far, so it stretches the empty spacer at the bottom until there is. The spacer changes the sheet's height, so it works the size out three times to settle it. It waits one frame first (`requestAnimationFrame`), so sections just opened have their real height.

@@ padReveal
**`padReveal()`**, for the controller: if the section with the next-prayer box is closed, close the others, open it and bring it to the top, and report that it did, so the press isn't also counted as a prayer.

@@ "$('prayBtn').onclick = openPrayers;"
**Today's Prayers** opens the sheet; **×** closes it.

---
title: Checking the achievements
summary: The numbers every achievement is judged on, the check after each redraw, and the earned pop-up.
---
@@ ^
**`achStats()`** goes through every devotion once and works out:
- **days**, **Our Fathers** (days × 15 or × 7), **made-up days** and **reflections**, added up over all devotions;
- **the longest run** of days in a row in any one devotion, each prayed on its own day: a made-up day breaks the run, so "A Year Unbroken" really is a year without missing a day;
- for one-year devotions: the most wounds honored in one (days × 15), how many are complete, and whether any was completed without a made-up day;
- for twelve years: the most years complete in one;
- **full months**: months of the crown with every day prayed ([[monthsOf]]);
- for each prayed day, the date it was **for** (not when it was marked): a Friday (counted once per date, across devotions), July 23, Good Friday;
- **Morning Offering**: a day whose prayers were **begun** before 7 AM (the first icon tapped, kept in `begun`; for a day marked without tapping, the time it was marked). **Night Watch**: a day marked after 9 PM. Both only for days prayed on their own day;
- **Holy Week**: for each year the devotion spans, whether Palm Sunday through Holy Saturday are all prayed.

@@ achPending
**`achPending`**: medals waiting to be announced; **`achFirstRun`**: whether this is the very first check.

@@ checkAch
**`checkAch(S)`**, run at the end of every [[render]] with the numbers render has already worked out (or works them out itself): any achievement newly reached gets today's date and goes into the queue. The very first time (for someone who had history before achievements were added), everything already reached is credited quietly into one pop-up, "You've already earned 28 achievements", instead of 28 separate ones.

@@ flagAch
**`flagAch(f)`**: notes something history can't show (`latin`, `shroud`) and checks again. Both are earned the moment their sheet opens, so the pop-up is held (**`achHeld`** names the sheet) until that sheet is closed, instead of covering what was just opened.

@@ flushAch
**`flushAch()`**: shows the queue as one pop-up, each medal with its name and description, and drops rose petals. Not while the PIN screen is up (the unlock calls it again shortly after, [[unlock]]), and not while a held sheet is still open: closing it calls it again ([[hide]]).

@@ "$('achNewDone').onclick = () => hide('achNewOverlay');"
**Thanks be to God** closes it; **See all** opens the full list.

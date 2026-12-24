---
title: Checking the achievements
summary: The numbers every achievement is judged on, the check after each redraw, and the earned pop-up.
---
@@ ^
**`achStats()`** goes through every devotion once and works out:
- **days**, **Our Fathers** (days × 15 or × 7), **made-up days** and **reflections**, added up over all devotions;
- **the longest run** of days in a row in any one devotion (made-up days count, since they fill the gap);
- for one-year devotions: the most wounds honored in one (days × 15), how many are complete, and whether any was completed without a made-up day;
- for twelve years: the most years complete in one;
- **full months**: months of the crown with every day prayed ([[monthsOf]]);
- for each prayed day, the date it was **for** (not when it was marked): a Friday (counted once per date, across devotions), July 23, Good Friday;
- **Morning Offering / Night Watch**: only from days marked on their own day (a day made up later doesn't count), by the hour it was marked;
- **Holy Week**: for each year the devotion spans, whether Palm Sunday through Holy Saturday are all prayed.

@@ achPending
**`achPending`**: medals waiting to be announced; **`achFirstRun`**: whether this is the very first check.

@@ checkAch
**`checkAch()`**, run at the end of every [[render]]: any achievement newly reached gets today's date and goes into the queue. The very first time (for someone who had history before achievements were added), everything already reached is credited quietly into one pop-up, "You've already earned 28 achievements", instead of 28 separate ones.

@@ flagAch
**`flagAch(f)`**: notes something history can't show (`latin`, `shroud`) and checks again.

@@ flushAch
**`flushAch()`**: shows the queue as one pop-up, each medal with its name and description, and drops rose petals. Not while the PIN screen is up: the unlock calls it again shortly after ([[unlock]]).

@@ "$('achNewDone').onclick = () => hide('achNewOverlay');"
**Thanks be to God** closes it; **See all** opens the full list.

---
title: Days, counts and the months of a year
summary: Day numbers, how many days are prayed, the streak, the projected finish, and how a year is cut into twelve months.
---
The arithmetic of the year. See [[days-and-dates]].

@@ ^
**`DAY`**: milliseconds in a day.

@@ midnight
**`midnight(d)`**: the start of that day on the phone's clock. Everything compares days this way, never times.

@@ base
**Day numbers.** A devotion's days are numbered from 0, the day it was begun ([[base]]). [[dateOf]] turns a number into a date (at noon, safely away from midnight, so a clock change can never tip it into the next day); [[idxOfDate]] turns a date into a number, rounding, because a day with a clock change is 23 or 25 hours long. [[todayIdx]] is today's number.

@@ total
**`total(c)`**: 365 or 4,380 days. **`count(c)`**: how many are marked. **`yearCount(c, y)`**: how many in year `y` of the twelve.

@@ prayedToday
**`prayedToday(c)`**: was anything marked today, whichever day it was for? (A missed day made up today counts.) The Shroud uses it to light today's marks.

@@ missedList
**`missedList(c)`**: every day before today that isn't marked, in order.

@@ streak
**`streak(c)`**: days in a row, counting back from today, or from yesterday if today isn't marked yet (so the streak doesn't drop to 0 at midnight before you've had a chance to pray). Only days prayed on their own day count: a made-up day fills its bead on the crown, but the streak stops at it, so "days in a row" means what it says.

@@ projected
**`projected(c)`**: the finish date if you pray one day of prayers every day from now on: today plus the days left (minus one if today isn't done yet, since today will be one of them). With no misses that's the anniversary; each missed day not yet made up pushes it a day later.

@@ fmtDate
**Dates as words**, in the phone's own language and style: "Thu, Dec 24, 2026", "Dec 24", "Dec 24, 2026", "7:12 PM".

@@ addMonthsClamp
**`addMonthsClamp(d, m)`**: the same day of the month `m` months later, or the month's last day if it's shorter: January 31 plus one month is February 28 (or 29), not March 3.

@@ monthsOf
**`monthsOf(c, y)`**: year `y` of a devotion cut into 12 months, each a range of day numbers. Month 1 runs from the day begun to the same date a month later, and so on; month 12 ends at day 365 of that year. So a devotion begun on the 13th shows "Nov 13 – Dec 12" as a month. The crown shows one month at a time, and the month rings are these twelve.

@@ locate
**`locate(c, i)`**: which year and month day `i` falls in. Used to show today's month when the screen opens.

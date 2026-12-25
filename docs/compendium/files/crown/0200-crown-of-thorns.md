---
title: The crown of thorns
summary: Which month is shown, the wreath, and one bead per day.
shots: 390-light-3-home-history, 884-light-9-twelve
---
The main graphic: a crown of thorns with one bead for each day of a month. See [[the-crown-of-thorns]].

@@ ^
**`view`**: which devotion, year and month the crown is showing.

@@ syncView
**`syncView()`**: when the devotion on screen changes (or [[view]]'s `cid` is cleared, which happens whenever the app comes back to the front), jump to the month holding today. Otherwise keep the month the reader chose, so tapping a bead doesn't send the crown back to today.

@@ CX
The crown's geometry, in a 360 × 360 drawing: the centre and the wreath's radius, 148.

@@ STAR
**`STAR`**: the points of a five-pointed star, the mark of a day with a reflection.

@@ wreathPaths
**The wreath**, drawn once when the app starts:
- **two strands** go round the circle, each wobbling in and out by 3.2 units as a sine wave with 18 waves per turn. The second is shifted a little (`+ 0.6`) and wobbles the other way, so the two cross and recross like twisted branches;
- **36 thorns**, alternately pointing out and in, each a thin triangle.

It's text (SVG path data) built by arithmetic, kept in [[WREATH]] and put under every redraw. There's a live example in [[the-crown-of-thorns]].

@@ drawCrown
**`drawCrown()`**, before a devotion is begun: the wreath, the gold cross, 30 faded beads, and "1 year of prayer" or "12 years of prayer" with "Tap to begin".

@@ drawCrown / const t = todayIdx(c),
**With a devotion**: the month in [[view]] is found ([[monthsOf]]), and its 28 to 31 days are spread evenly round the circle, starting at the top. Each bead gets a class for its state (done, today, missed or future, plus `made` if it was made up), a bigger invisible circle that's easier to tap, a ring (shown for today), and a gold drop that only shows once prayed. A day with a reflection gets the gold star just outside its bead. Each bead also carries an `aria-label` ("Day 47, Thu, Dec 24, 2026: prayed, made up"), so a screen reader can say what it is.

The date of each day is written just inside the circle, today's in blue.

@@ drawCrown / const first = dateOf(c, mo.from),
**The centre**: "Month 4 of 12" (with "Year 2 ·" for twelve years), the count for the month ("28 / 30"), the month's dates, and a line that says what to do next: *Tap today's bead when prayed*, *Today is prayed. God bless you.*, *Tap a month below for today* (when looking at another month), *Make up the days that remain* (after the calendar year has ended), or *Deo gratias* when it's complete.

In month 12 of a year that has a 29 February in it, a last line says *Leap year: ends a day early*: every year of prayer is 365 days ([[YEAR_DAYS]]), so that month ends the day before the anniversary.

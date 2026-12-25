---
title: Days and dates
summary: How the days of a year (or twelve) are numbered, how they're grouped into months, and how the streak and the finish date are worked out.
---
A day's prayers count for the day they're marked **on this phone's clock**, from midnight to midnight.

## Day numbers

Every devotion numbers its days from **0**, the day it was begun. [[dateOf]] turns a day number into its date, and [[idxOfDate]] a date into its number; [[todayIdx]] is today's. Both work from local midnight, so praying at 11:58 pm counts for today and 12:02 am for tomorrow, wherever you are.

Every year of a devotion is **365 days** ([[YEAR_DAYS]]): day 0 to 364 for one year, 0 to 4,379 for twelve. That keeps all the arithmetic simple, and matches 15 × 365 = 5,475. The cost is that a year begun before a 29 February ends one calendar day earlier than its anniversary. The crown says so in that year's twelfth month: *Leap year: ends a day early*.

## Months of the crown

The crown shows one **month** at a time, but a devotion's months don't match the calendar's: a year begun on 26 August runs 26 Aug–25 Sep, 26 Sep–25 Oct, and so on. [[monthsOf]] works out the twelve months of year `y` as day-number ranges `{from, to}`:

- month `m` starts on the same day of the month as the start, `m` months later ([[addMonthsClamp]]);
- if that month is too short (a start on the 31st, and then February), it starts on the month's last day instead;
- month 12 ends wherever the 365 days end.

So months are 28 to 31 days, and the crown has as many beads as its month has days.

```try
id: months-of
title: The twelve months of a year
kind: rules
show: monthsOf
inputs: Begun 31 Jan 2027 = '2027-01-31' | Begun 26 Aug 2026 = '2026-08-26' | Begun 1 Mar 2027 = '2027-03-01'
ideas: Change `m === 11 ? hi` to always use the next month's start, and see the last month run past day 365 | Try a start on 29 February: change the first line to `const [y, m, d] = [2028, 2, 29];`
---
const [y, m, d] = input.split('-').map(Number);
const c = { kind: 'one', start: new Date(y, m - 1, d, 9).toISOString(), prayed: {} };
table(monthsOf(c, 0).map((r, i) => [i + 1, fmtShortY(dateOf(c, r.from)), fmtShortY(dateOf(c, r.to - 1)), r.to - r.from, `${r.from}–${r.to - 1}`]),
  ['Month', 'First day', 'Last day', 'Beads', 'Day numbers']);
```

[[locate]] goes the other way: which year and month a day number falls in, so the crown can open on today's month.

## Days in a row

[[streak]] counts back from today while each day is prayed. If today isn't prayed **yet**, it starts at yesterday instead: today isn't over, so a streak isn't broken until a whole day passes without the prayers. Only days prayed **on their own day** count: a made-up day fills its bead, but the streak stops at it.

[[projected]], the expected finish, is today plus the days still to pray: from tomorrow if today is done, or counting today if it isn't. It assumes one day prayed each day from now on, making up missed days at the end.

```try
id: streak-finish
title: Days in a row, and the expected finish
kind: logic
show: streak, projected
inputs: Prayed today = 0 | Not yet today = 1 | Missed yesterday = 2 | Missed three days ago = 3 | Made up three days ago = 4
ideas: Make the streak start only at today: change `ok(t) ? t : t - 1` to `t` | Let made-up days keep a streak going again: change `ok` to `i => c.prayed[i]` and try the last button | Begin 300 days ago instead of 40 and see the finish come closer
---
// a year begun 40 days ago, prayed every day except one (or none)
const start = new Date(); start.setDate(start.getDate() - 40);
const c = { kind: 'one', start: start.toISOString(), prayed: {}, madeUp: {} };
for (let i = 0; i <= 40; i++) {
  if (input === 1 && i === 40) continue;             // today not yet
  if (input === 2 && i === 39) continue;             // yesterday
  if (input === 3 && i === 37) continue;             // three days ago
  c.prayed[i] = dateOf(c, i).toISOString();
  if (input === 4 && i === 37) c.madeUp[i] = true;    // prayed later, as made up
}
table([[todayIdx(c) + 1, count(c), streak(c), fmtDate(projected(c))]], ['Today is day', 'Days prayed', 'Days in a row', 'Expected finish']);
```

## Missed days

[[missedList]] lists every day before today that isn't prayed: these are the dashed beads, and what "Mark Day 18 as made up" in the prayer sheet offers first. After a devotion's calendar has ended (day 365 has passed), the main screen's note says how many are still to make up, "There is no hurry", and today's bead is no longer offered: each missed bead is tapped as it's made up ([[marking-days]]).

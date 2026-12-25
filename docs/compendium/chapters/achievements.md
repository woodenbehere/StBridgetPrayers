---
title: Achievements
summary: The 39 medals, the numbers they're judged on, how Easter is found for the Holy Week ones, and how a medal is drawn.
shots: 390-light-8-achievements, 390-light-2-achievements-earned
---
There are 39 achievements in seven categories ([[ACHIEVEMENTS]], listed in full in [[src/js/achievements/0700-achievement-list.js]]). Each is earned once and kept with the date, even if its history is later unmarked.

!shot 390-light-8-achievements | The achievements, with the sample history: earned medals gold, the rest waiting with their progress

## Worked out from history

Almost every achievement is worked out from the devotions themselves, so a restored backup earns them all back. Days in a row count only days prayed on their own day, so "A Year Unbroken" really is unbroken; Morning Offering goes by when the day's prayers were begun (the first icon tapped). [[achStats]] goes through every devotion once and works out a dozen numbers: days prayed, Our Fathers, the longest run of days in a row, full months of the crown, Fridays, reflections, years complete, and so on. Each achievement just names one of those numbers and a goal: "Forty Days" is `v: S => S.longest`, `goal: 40`.

The only two that history can't show, opening the Shroud and praying in Latin, are kept as `flags` when they happen ([[flagAch]]).

```try
id: ach-stats
title: The numbers behind the medals
kind: logic
show: achStats
inputs: 120 days, 3 missed = 120 | A whole year = 365 | Two weeks = 14
ideas: Make day 50 a made-up day (`c.madeUp[50] = true` before the line with `state =`) and see the longest run split in two | Add a Friday count for twelve years only
---
// one devotion, begun `input` days ago, prayed every day except a few
const start = new Date(); start.setDate(start.getDate() - input + 1);
const c = { id: 'x', kind: 'one', start: start.toISOString(), prayed: {}, madeUp: {}, reflections: { 3: { text: 'Thanks' } } };
for (let i = 0; i < input; i++) if (!(input === 120 && [30, 61, 90].includes(i))) c.prayed[i] = dateOf(c, i).toISOString().slice(0, 11) + '19:30:00';
state = { commitments: [c], current: { one: 'x' }, journal: [], ach: {}, flags: {} };
const S = achStats();
table(Object.entries(S).filter(([, v]) => typeof v !== 'object'), ['Number', 'Value']);
const got = ACHIEVEMENTS.filter(a => a.v(S) >= a.goal);
print(`${got.length} of ${ACHIEVEMENTS.length} earned: ${got.map(a => a.name).join(', ')}`);
```

## When they're checked

[[checkAch]] runs at the end of every [[render]]. Anything newly reached is dated today and queued, and [[flushAch]] shows the queue as one pop-up with petals, never on top of the PIN screen. The two earned by opening something (the Shroud, the Latin) wait until that sheet is closed, so the medal doesn't cover what you just opened. The very first check, for history that existed before achievements were added, credits everything at once in a single "You've already earned…" pop-up instead of one each.

!shot 390-light-2-achievements-earned | The first check, after a sample history is loaded

## Feasts and Holy Week

"Good Friday", "All of Holy Week" and "St. Bridget's Feast" (July 23) are judged by the date each day was **for**, not when it was marked. Easter moves every year, so [[easterOf]] works it out with the "anonymous Gregorian" method: about a dozen whole-number divisions that follow the Church's rule (the first Sunday after the first full moon on or after the spring equinox, as the calendar tables reckon them).

```try
id: easter
title: Easter, Good Friday and Palm Sunday
kind: rules
show: easterOf
inputs: 2026–2035 = 2026 | 2036–2045 = 2036
ideas: Change `+ 114` to `+ 113` and see every Easter move a day | Add Ash Wednesday: 46 days before Easter
---
const d = (e, n) => { const x = new Date(e); x.setDate(x.getDate() + n); return fmtDate(x); };
table(Array.from({ length: 10 }, (_, k) => { const e = easterOf(input + k); return [input + k, d(e, -7), d(e, -2), fmtDate(e)]; }),
  ['Year', 'Palm Sunday', 'Good Friday', 'Easter']);
```

## Drawing a medal

[[medalSvg]] draws an **earned** medal as a crimson rim, a gold face lit from the top left (a radial gradient from pale to deep gold), a thin light ring, and the category's picture in crimson. A **locked** medal is a plain disc with a dashed ring and a faint picture.

```try
id: medals
title: One medal from each category
kind: art
show: medalSvg
inputs: Earned = 1 | Not yet = 0
ideas: Move the light: change `cx="35%" cy="30%"` to `cx="65%" cy="70%"` | Make the rim gold too: change the first `#7d1624` to `#8a6418`
---
for (const cat of ACH_CATS) {
  const a = ACHIEVEMENTS.find(x => x.cat === cat.id);
  svg(medalSvg(a, !!input), { width: 72, caption: cat.name });
}
```

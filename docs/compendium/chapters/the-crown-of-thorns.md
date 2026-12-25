---
title: The crown of thorns
summary: How a month of the year is drawn as a ring of beads on a crown of thorns, and how the month rings and year tabs move through a year or twelve.
shots: 390-light-3-home-history, 390-light-9-twelve
---
The main screen's picture is a crown of thorns with one bead for each day of a month of the devotion. A year is twelve such months ([[days-and-dates]]), so every day of the year has its bead on one of twelve crowns, and twelve years have 144.

!shot 390-light-3-home-history | Month 4 of a year begun in August: crimson beads prayed, dashed beads missed, the gold-dashed one made up, the blue ring today

## The thorns

[[wreathPaths]] draws the crown once, when the app starts (it never changes, so it's kept in `WREATH`):
- **two wavy circles**, each a 360-point path whose radius rises and falls 18 times round the circle (`3.2 × sin(18t)`). The second is shifted by 0.6 so the two strands cross, like a woven branch;
- **36 thorns**, small triangles pointing alternately out and in.

## The beads

[[drawCrown]] places the month's days evenly round the circle, starting at the top: 30 beads 12° apart, 31 beads 11.6° apart. Each bead is a small group of shapes, and its **class** says what it is; the stylesheet does the colouring:

| Class | Meaning | Looks |
|---|---|---|
| `done` | prayed | crimson, with a gold drop of blood |
| `done made` | prayed later, as made up | crimson with a gold dashed edge |
| `today` | today, not yet prayed | a blue ring round it |
| `missed` | before today, not prayed | a dashed outline |
| `future` | still ahead | faint |

A day with a reflection also gets a small gold star. Inside the ring, each bead's date; in the middle, "Month 4 of 12", the month's count ("19 / 30"), its dates and a line saying what to do next. In the twelfth month of a year with a 29 February in it, a last line says *Leap year: ends a day early*.

```try
id: crown
title: A month on the crown
kind: art
show: wreathPaths
inputs: 30 days = 30 | 31 days = 31 | 28 days = 28
ideas: Change `t * 18` to `t * 9` for longer, lazier waves in the thorns | Change `k < 36` to `k < 72` for twice as many thorns | Make the strands cross less: change `+ 0.6` to `+ 0.1`
---
// a month with today on day 20, two missed days and one made up
const n = input, today = 19, missed = [6, 13], made = 9;
let s = wreathPaths() + `<g transform="translate(${CX},${CY - 74})"><path class="cross-gold" d="M-3,-17h6v10h10v6h-10v20h-6v-20h-10v-6h10z"/></g>`;
for (let k = 0; k < n; k++) {
  const a = ((-90 + (k * 360) / n) * Math.PI) / 180, x = CX + R * Math.cos(a), y = CY + R * Math.sin(a);
  const st = k === today ? 'today' : k > today ? 'future' : missed.includes(k) ? 'missed' : 'done' + (k === made ? ' made' : '');
  s += `<g class="bead ${st}" transform="translate(${x.toFixed(1)},${y.toFixed(1)})"><circle class="ring" r="14"/><circle class="b" r="9"/><path class="drop" d="M0,-4.6 C2.6,-1.2 3.2,.6 3.2,1.6 A3.2,3.2 0 0 1 -3.2,1.6 C-3.2,.6 -2.6,-1.2 0,-4.6Z"/></g>`;
  s += `<text class="dnum${k === today ? ' today' : ''}" x="${(CX + (R - 24) * Math.cos(a)).toFixed(1)}" y="${(CY + (R - 24) * Math.sin(a)).toFixed(1)}">${k + 1}</text>`;
}
s += `<text class="c-small" x="${CX}" y="${CY - 30}">Month 1 of 12</text><text class="c-big" x="${CX}" y="${CY + 12}">${today - missed.length} / ${n}</text>`;
svg(`<svg viewBox="0 0 360 360" width="320">${s}</svg>`, { caption: `${n} beads, ${(360 / n).toFixed(1)}° apart` });
```

## Month rings and year tabs

Under the crown, [[drawNav]] draws twelve small **rings**, one per month, each filled crimson as far as that month is prayed (a dash exactly that fraction of the circle long), with a gold dot in the current month. Tap one to show that month.

!shot 390-light-9-twelve | Twelve years: the year tabs above the month rings

For twelve years, a row of **year tabs** sits above them, Yr 1 to Yr 12, each with a thin bar for that year. The year and month on show are kept in `view` ([[syncView]]), which returns to today's month whenever you switch devotion or come back to the app.

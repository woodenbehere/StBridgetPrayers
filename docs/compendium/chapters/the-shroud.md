---
title: The Shroud
summary: How 5,475 marks are placed on a picture of the Shroud of Turin, always in the same places, and how they light as the days are prayed.
shots: 390-light-7-shroud
---
The Shroud button opens a picture of the Shroud of Turin: linen with the faint front and back of a figure, and **5,475 small marks**, one for each of the blows Our Lord revealed to Saint Bridget. They light crimson as the devotion goes on, and today's in gold.

!shot 390-light-7-shroud | 120 days into a year: 1,800 of the 5,475 wounds honored

## How many light

[[shLit]] works out how many marks are lit:

| Devotion | Lit | Today's |
|---|---|---|
| One year | 15 for every day prayed: each Our Father honors one wound, so a whole year lights all 5,475 | the 15 of today, once it's prayed |
| Twelve years | the same **fraction** of the Shroud as of the 4,380 days (rounded) | the marks today added, one or two |

## Placing the marks

The marks aren't stored: [[shBuild]] works them out the first time the Shroud is opened. Each part of the body has its share of marks ([[SH_ALLOC]]), most on the back and the backs of the legs from the scourging. For each part it tries random points in a box around the part, and keeps one only if it falls inside the part's shape and isn't too close to another mark.

The "random" points come from **mulberry32**, a tiny random number generator, started from the same seed every time (20261119). So the sequence of numbers, and therefore every mark's place, is identical on every phone and every visit: your Shroud never rearranges itself, and a mark lit today stays lit in the same spot.

Then the marks are **shuffled** with the same generator into [[SH_ORDER]], the order they light in. Without that, a year would fill the Shroud from the head down; with it, each day's 15 marks are scattered over the whole body.

```try
id: shroud
title: The Shroud on day 1, 100 and 365
kind: art
show: shBuild
inputs: Day 1 = 1 | Day 100 = 100 | Day 250 = 250 | Day 365 = 365
ideas: Change the seed `20261119` to any other number: every mark moves, but the counts stay exact | Change `minD` from `2.1` to `3` for marks spaced further apart (watch the crowded parts) | Comment out the shuffle at the end and see the marks light from the crown downward
---
shBuild();
const lit = Math.min(SHROUD_N, input * 15), litSet = new Set(SH_ORDER.slice(0, lit));
const on = [], off = [];
SH_DOTS.forEach((_, i) => (litSet.has(i) ? on : off).push(i));
svg(`<svg viewBox="0 0 420 600" width="300"><defs><filter id="shBlur"><feGaussianBlur stdDeviation="2.2"/></filter></defs>
  <rect width="420" height="600" fill="#e9dcbf"/>${shFigure(true)}${shFigure(false)}
  <path d="${shDotsPath(off, 1.05)}" fill="rgba(110,80,50,.42)"/><path d="${shDotsPath(on, 1.3)}" fill="#b3202f"/></svg>`,
  { caption: `Day ${input}: ${nf(lit)} of ${nf(SHROUD_N)} lit` });
const parts = {};
SH_DOTS.forEach(p => (parts[p.part] = (parts[p.part] || 0) + 1));
table(Object.entries(parts).map(([k, n]) => [k, n]), ['Part', 'Marks']);
```

## The figures

[[shFigure]] draws each figure from a few soft shapes (a head, a torso, arms and legs as thick rounded lines) at a third of full strength, blurred, so they read like the faint image on the cloth rather than a drawing. On the front, the forearms fold across the body to the crossed hands, as on the Shroud; on the back they hang at the sides.

All 5,475 marks of one colour go into a **single SVG path** ([[shDotsPath]]): each mark is two half-circle arcs. Three paths (unlit, lit, today) draw far faster than 5,475 separate circles would.

## Tapping a part

The Shroud can be zoomed (four steps, up to 3.4×) and moved, and tapping a part of the body outlines it in blue and shows what it honors: its name, a line from the prayers, how many of its marks are lit, and a link that opens that prayer ([[SHROUD_REGIONS]]). The one-year and twelve-year devotions group the parts differently: the twelve-year by the seven times the Blood was shed.

Opening the Shroud the first time earns "Before the Shroud".

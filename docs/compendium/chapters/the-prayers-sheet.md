---
title: Today's Prayers
summary: How the day's prayers become a list of steps, each with a row of icons, a next-prayer box, and crimson as each is finished.
shots: 390-light-5-prayers
---
**Today's Prayers** opens a full-screen sheet with everything for the day, drawn by [[drawPrayers]]: the devotion's title and "Day 47 of 365", the intention, Saint Bridget's story, every prayer in its own closed section, the promises, and a button at the end.

!shot 390-light-5-prayers | Partway through: the first prayer crimson, the second open with its next-prayer box

## Steps

[[bdSteps]] turns the devotion's words into **steps**, the things to pray in order, each a short sequence of icons:

| Step | Icons |
|---|---|
| the opening prayer (twelve years) | ♥ (one) |
| each prayer | 🙏 Our Father · 🌹 Hail Mary · the prayer's own picture |
| the Conclusion (one year) | ♥ with a flame (one) |

So one year is 15 steps of three and the Conclusion: **46 taps** a day. Twelve years is the opening prayer and 7 steps of three: **22**.

```try
id: steps
title: The day's steps and their icons
kind: rules
show: bdSteps
inputs: One year = 'one' | Twelve years = 'twelve'
ideas: Leave out the Our Father and Hail Mary icons: change `['of', 'hm', 'p' + k]` to `['p' + k]` and count again | Put the prayer's picture first: `['p' + k, 'of', 'hm']`
---
kind = input;
const steps = bdSteps();
print(`${steps.length} steps, ${steps.reduce((n, s) => n + s.seq.length, 0)} icons a day`);
const W = 52, row = (seq, y) => seq.map((code, i) => `<g transform="translate(${26 + i * W},${y})">${bdIcon(code)}</g>`).join('');
const lines = steps.slice(0, 4).concat(steps.length > 4 ? [steps[steps.length - 1]] : []);
svg(`<svg viewBox="0 0 ${3 * W + 120} ${lines.length * 60}" width="${3 * W + 120}">${lines.map((s, j) =>
  row(s.seq, 30 + j * 60) + `<text x="${3 * W + 14}" y="${35 + j * 60}" font-size="13" fill="currentColor">${s.seq.length === 1 ? bdLabel(s.seq[0]) : bdLabel(s.seq[2])}</text>`).join('')}</svg>`,
  { caption: 'The first steps, and the last' });
```

## The pictures of the prayers

Every prayer has a picture of its own, from [[BD_ICON]], listed in order in [[BD_MOTIF]]. The twelve-year devotion shares several with the one-year (the drop, the chalice, the crown, the nails) where the prayers honor the same moment.

```try
id: motifs
title: The picture for every prayer
kind: art
show: BD_MOTIF
inputs: One year = 'one' | Twelve years = 'twelve'
ideas: Swap two pictures in the list, say `'shield'` and `'heart'`, and see the order change | Give the twelve-year Flogging the nails instead: change `'scourge'` to `'nails'`
---
kind = input;
BD_MOTIF[kind].forEach((m, k) => svg(BD_ICON[m], { width: 64, caption: `${k + 1} · ${bdLabel('p' + k, true).split(' - ')[1]}` }));
```

## The icon rows and the next-prayer box

Each section holds its step's row of icons ([[bdRow]]). Tap the next icon as you finish each part, or tap anywhere in the row: the row always fills in order, so the Hail Mary can't be lit before the Our Father. Tapping the newest lit icon takes it back.

The section of the step you're on also has the **next-prayer box** ([[nextBox]]): "NEXT · HAIL MARY", the whole text of that one prayer, and ‹ Back / Prayed ›. Swipe it left to go on, right to go back ([[swipe-and-controller]]).

How many icons are lit is kept per step, for today only, under `stbridget-data-beads` ([[bdCounts]]). It's saved on every tap, so closing the app doesn't lose your place. A new day starts empty.

## Finishing a prayer

When a row fills, its icons pop one after another, the section closes, and the next opens at the top of the sheet ([[setRow]]). A finished prayer's heading, badge and text turn **crimson** ([[applyProgress]]): any prayer whose row is full, any before the furthest one you've opened today (in case you prayed from the text without tapping), or all of them once today is marked.

When the last row fills, today is marked by itself ([[allPrayed]]).

## Picking up where you left off

Close the sheet partway through, even by closing the app, and open it again: [[resumePlace]] opens the prayer you're on, just under the header. With every prayer said but the day not marked, it goes to the mark button; with nothing prayed or the day done, to the top.

## The button at the end

It says what's left: **I prayed today · mark it**, *Today is marked. God bless you.*, **Mark Day 18 as made up** after the calendar has ended (finishing every icon does the same), or **Begin this devotion**.

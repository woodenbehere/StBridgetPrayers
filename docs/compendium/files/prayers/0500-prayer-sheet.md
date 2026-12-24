---
title: Building the prayer sheet
summary: Every section of Today's Prayers, in English or Latin.
shots: 390-light-5-prayers, 390-dark-6-latin
---
See [[the-prayers-sheet]].

@@ ^
**`para(list)`**: each paragraph of a prayer as its own `<p>`, made safe with [[esc]].

@@ lang
**`lang`**: `"en"` or `"la"`, remembered between visits. **`T(en, la)`** picks the English or Latin of a label, so every heading and button follows the toggle.

@@ drawPrayers
**`drawPrayers()`** picks [[PRAYERS]] or [[PRAYERS_LA]], then the devotion being shown. It sets the sheet's title ("Today's Prayers" / "Orationes hodiernae") and the toggle, and marks the text's language for screen readers.

Two small builders: **`sec`**, one section (a `<details>` whose heading opens and closes it, with its badge, its number in the prayer list `data-p` and its place in today's rows `data-step`), and **`sub`**, the Our Father or Hail Mary drop-down.

@@ drawPrayers / let sub2 = '';
**The top**: the devotion's title and "Day 47 of 365" (or "Day 1,412 of 4,380 · Year 4 of 12"), the blue "Praying for" box, and St. Bridget's story, closed.

@@ drawPrayers / let step = 0;
**The prayers.** Each one that's prayed in order (the opening prayer, every prayer, the Conclusion) is a **step**, numbered from 0. Its section holds its icon row ([[bdRow]]), and then:
- if it's the step you're on, the **next-prayer box** ([[nextBox]]);
- otherwise its whole text: the Our Father and Hail Mary as drop-downs, then the prayer, so you can read ahead or look back.

Every section starts closed: opening them is how you move through the prayers (and see [[resumePlace]], which opens the one you're on).

@@ drawPrayers / '★',
**The promises**, with the introduction and the twelve-year note.

@@ drawPrayers / // mark-today button
**The button at the end** says what's left to do: **I prayed today · mark it**; *Today is marked. God bless you.*; *Completed. Deo gratias.*; after the calendar has ended, **Mark Day 18 as made up** (the earliest missed day); with no devotion, **Begin this devotion**. Then the source link and an empty spacer, which [[alignTo]] can stretch so the last prayer can scroll right to the top. Last, [[applyProgress]] colours the finished prayers crimson.

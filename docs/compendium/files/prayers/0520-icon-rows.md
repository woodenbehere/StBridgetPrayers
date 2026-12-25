---
title: Icon rows and the next-prayer box
summary: Today's steps, today's counts, an icon row, and the box that holds the prayer to say next.
shots: 390-light-5-prayers
---
See [[the-prayers-sheet]].

@@ ^
**`bdSteps()`**: today's prayers as a list of **steps**, each a sequence of icons to light: the opening prayer (one icon), then each prayer (Our Father, Hail Mary, the prayer), then the Conclusion (one icon). One year: 15 steps of 3 and the Conclusion, 46 icons. Twelve years: the opening prayer and 7 steps of 3, 22 icons. The codes are `op`, `of`, `hm`, `p0`…`p14` and `cl`.

@@ BEAD_KEY
**Today's counts**, saved under `stbridget-data-beads` on every tap, so they survive closing the app.

@@ bdCounts
**`bdCounts()`**: how many icons are lit in each step, for today and the devotion on screen (keyed `one:<id>`). A new day starts empty: if the saved day isn't today, it's thrown away, so yesterday's half-finished prayers never carry over.

@@ bdSave
**`bdSave()`** writes them.

@@ rowLen
**`rowLen`**, **`rowFull`** and **`curStep()`**: a step's number of icons, whether it's all lit, and the first step that isn't, the one you're on (or −1 when every step is done).

@@ bdBegun
**`bdBegun(c)`**: when the first icon of today was tapped for this devotion, kept with today's taps (set in [[setRow]]). [[markToday]] stores it with the day, so Morning Offering can go by when the prayers were begun rather than when the day was marked.

@@ bdIcon
**`bdIcon(code)`**: the picture for a code: the heart for the opening prayer, the heart with a flame for the Conclusion, the prayer's own picture from [[BD_MOTIF]], or the praying hands and the rose.

@@ bdLabel
**`bdLabel(code, full)`**: its name, in English or Latin: "Our Father", "Opening prayer", "First Prayer", or with `full`, "First Prayer - The Last Supper".

@@ bdRow
**`bdRow(st)`**: one row of icon buttons: lit ones crimson (`on`), all of them gold when the row is full, and the next one to pray with a pale blue background (`next`). Each says what it is to a screen reader ("Hail Mary, prayed").

@@ nextBox
**`nextBox(st)`**: the **next-prayer box**: "NEXT · HAIL MARY", "‹ swipe ›", the whole text of that prayer, and ‹ Back / Prayed › for those who'd rather tap than swipe. Back is greyed out at the very first prayer of the day.

---
title: Icon rows and the next-prayer box
summary: The icons in their three states, the pop, the swipe box, the Our Father / Hail Mary drop-downs, and the dialogs.
shots: 390-light-5-prayers
---
@@ ^
**The icons** (48 px buttons): unprayed, they're outlines in the bead colour; prayed (`on`), crimson with a faint glow; when the whole row is done (`gold`), gold. The next one to pray has a pale blue background. An icon just tapped **pops**: it grows from half size, turning from −30° to upright, in 0.45 seconds, with a slight overshoot.

@@ ".next-prayer {"
**The next-prayer box**: pale blue, the label in blue capitals ("NEXT · OUR FATHER"), "‹ swipe ›" on the right, the prayer at the reader's text size (`--ps`, see [[setSize]]), and ‹ Back / Prayed › at the bottom. `touch-action: pan-y` lets the page scroll up and down but hands sideways movements to the swipe code. (`.np-of` is unused.)

@@ "details.sub {"
**The Our Father and Hail Mary drop-downs** shown in a prayer that isn't the current one: smaller, blue, on a tinted background.

@@ "#prayBody {"
**The prayer text**: `--ps` starts at 1, and every size is multiplied by it. The promises are a numbered list with the numbers in small amber circles. (`.rub` and `blockquote` are no longer drawn by anything.)

@@ ".dialog {"
**Small dialogs** (a day, a missed day, a new devotion): rounded all round, with a row of equal buttons. The two devotion choices in "Begin a new year" are cards; the chosen one gets a crimson border.

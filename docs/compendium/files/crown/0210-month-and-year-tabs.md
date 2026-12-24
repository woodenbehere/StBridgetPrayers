---
title: Month rings and year tabs
summary: The twelve small rings under the crown, and the year tabs above it for the twelve-year devotion.
shots: 390-light-3-home-history, 884-light-9-twelve
---
@@ ^
**`ringSvg(frac, cur)`**: one small ring. The crimson arc is drawn with a dash exactly as long as the prayed fraction of the circle's circumference (`stroke-dasharray`); the stylesheet turns it to start at the top. The current month gets a gold dot in the middle.

@@ drawNav
**`drawNav()`**: for twelve years, the twelve year tabs ("Yr 1"…"Yr 12"), each with a thin bar for that year, the chosen one crimson and the current one with a gold border. Then the twelve month rings of the year being shown, each labelled with the month it starts in ("Nov", "Dec"…), the chosen one highlighted.

@@ "$('months').addEventListener('click', e => {"
**Tapping a month ring** shows that month on the crown.

@@ "$('years').addEventListener('click', e => {"
**Tapping a year tab** shows that year: at today's month if it's the current year, otherwise its first month.

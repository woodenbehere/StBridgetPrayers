---
title: The crown of thorns
summary: The year tabs, the wreath, each kind of bead, and the two animations.
shots: 390-light-3-home-history, 884-light-9-twelve
---
How the crown drawn by [[drawCrown]] looks. See [[the-crown-of-thorns]].

@@ ^
**The card and the year tabs**: the year tabs (twelve years only) scroll sideways with no scroll bar; the chosen year is crimson, and the current year has a gold border. Each tab has a thin bar showing how much of that year is prayed.

@@ "svg.crown {"
**The wreath**: two brown strands and their thorns, and the gold cross at the centre.

@@ ".bead {"
**The beads**, one class per state:

| State | Looks like |
|---|---|
| future | a linen bead, faded |
| today | a linen bead in a blue ring that pulses (its opacity rises and falls every 2.4 seconds) |
| missed | an empty bead with a dashed rose outline |
| done | crimson, with a gold drop in the middle |
| made up | crimson with a dashed gold edge |
| just marked | glows: a crimson halo swells to 14 px and settles at 4 px over 1.8 seconds |

The invisible `.hit` circle is larger than the bead, so a thumb doesn't have to land exactly on it.

@@ ".dnum {"
**The text**: the date under each bead (today's in blue and bold), and the centre lines: the small capitals, the big count in Cinzel, and the italic crimson captions. The gold star marks a day with a reflection.

@@ "@keyframes pulse"
The two animations: `pulse` for today's ring, `glow` for a bead just marked.

@@ "/* small phones: month rings in rows of four */"
**Small phones** (360 px and under): the month rings go four to a row instead of six.

---
title: Drawing the Shroud
summary: The figures, how many marks are lit, drawing them, a tapped region, and zoom.
shots: 390-light-7-shroud
---
@@ ^
**`shFigure(front)`**: a faint figure, front or back, built from the same measurements as the marks: an ellipse for the head, the torso polygon, thick round-ended lines for the limbs, ellipses for the hands and feet. It's drawn at a third of its strength and blurred, like the faint image on the linen.

@@ shDotsPath
**`shDotsPath(list, r)`**: many marks as **one** SVG path, each a small circle drawn with two arcs. Three paths (still to honor, honored, today) instead of 5,475 separate circles keep the drawing quick on a phone.

@@ shZoom
**`shZoom`**: the zoom step (1×, 1.6×, 2.4×, 3.4×); **`shSel`**: the tapped region, if any.

@@ shLit
**`shLit(c)`**: how many marks are lit, and how many of those are today's:
- **one year**: 15 per day prayed, one per Our Father and Hail Mary, up to 5,475. If anything was marked today, the last 15 lit are today's;
- **twelve years**: the same proportion of the 5,475 as the share of the 4,380 days prayed, so the marks fill together over the twelve years (about 1.25 marks a day).

@@ drawShroud
**`drawShroud()`**: places the marks if that hasn't been done ([[shBuild]]), works out which are lit, then writes the title, the explanation and the count ("1,770 of 5,475 wounds honored", or for twelve years the Our Fathers toward 30,660). The cloth: a linen gradient, a fine diagonal weave, two darker lines down the long edges with a few small triangles, suggesting the scorch lines and patches left by the fire of 1532, a dashed fold down the middle, the two faint figures, FRONT and BACK, and the three paths of marks: faint brown, crimson and gold (today's, which glow). A tapped region gets a thin blue ring round each of its marks.

@@ drawShInfo
**`drawShInfo()`**: under the cloth, either "Tap any part of the Shroud…" or the tapped region: its name, its line, how many of its marks are lit, and **Read the Third Prayer** (or whichever), which closes the Shroud and opens the prayer sheet at that prayer, closed sections around it.

@@ applyShZoom
**Zoom**: the SVG is made wider than its frame (160 %, 240 %…), and the frame scrolls. **`shZoomTo`** keeps the point in the middle of the frame where it was, so zooming in doesn't throw you to the corner.

@@ "$('shroudSvg').addEventListener('click', e => {"
**Tapping the cloth**: the tap's position is converted to the drawing's own units (the SVG can be any size on screen), and the nearest mark within 14 units decides the region. Tapping the same region again, or empty linen, clears the choice.

@@ "$('shroudBtn').onclick = () => {"
**Opening the Shroud** resets the zoom and the choice, draws it and shows it. Then it earns "Before the Shroud" the first time ([[flagAch]]): after the sheet is open, so the medal's pop-up waits until the Shroud is closed instead of covering it.

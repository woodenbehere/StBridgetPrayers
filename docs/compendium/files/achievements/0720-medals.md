---
title: Medals and the achievement screens
summary: The medal pictures, the card on the main screen, the full list, and one medal's details.
shots: 390-dark-8-achievements
---
@@ ^
**`ACH_ICONS`**: the seven category pictures, drawn small enough to sit in the middle of a medal.

@@ medalSvg
**`medalSvg(a, earned, glint)`**: an **earned** medal is a crimson rim, a gold face shaded from pale at the top left to deep at the bottom right (a radial gradient, which reads as light falling on metal), a thin light inner ring, and the category's picture in crimson. A **locked** one is a plain bead-coloured disc with a dashed ring and a faint picture. The gradient needs an id, which must be different for every medal on the page, so a random one is made each time.

@@ achProgress
**`achProgress`**: how far towards the goal, never more than it. **`medalBtn`**: a medal as a button, with its name and, if locked, a thin progress bar.

@@ drawAchCard
**`drawAchCard(S)`**: the card on the main screen: "Achievements 30 of 39", a gold bar, and four medals: the most recently earned, filled up with the locked ones you're closest to.

@@ openAch
**`openAch()`**: the full list, grouped by category.

@@ openAchDetail
**`openAchDetail(id)`**: one medal, large: its name, what it's for, and either the date it was earned or how far along you are ("49 of 100").

@@ "document.addEventListener('click', e => {"
Any medal anywhere (the card, the list, the earned pop-up) opens its details. Close buttons.

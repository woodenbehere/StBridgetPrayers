---
title: The devotion switch and render()
summary: One year / Twelve years, and the one function that redraws the main screen.
shots: 884-light-9-twelve
---
@@ ^
**`drawKind()`**: the eyebrow line ("Fifteen prayers · One year"), which half of the switch is crimson, the Start button's words, and the Shroud button's title ("The 5,475 Wounds" or "The 7 Bloodsheds").

@@ "$('kindSeg').addEventListener('click', e => {"
**Switching devotion** saves the choice as the default, so the app opens to it next time.

@@ render
**`render()`** redraws the whole main screen, in order: the month to show ([[syncView]]), the switch, the intention, the crown and its rings, the stats, the note, the history, then works out the achievement numbers once ([[achStats]]) and uses them both to check for newly earned achievements ([[checkAch]]) and to draw their card. The big button reads "The Prayers" instead of "Today's Prayers" once the devotion is complete. Almost every action ends by calling it: see [[drawing-the-screen]].

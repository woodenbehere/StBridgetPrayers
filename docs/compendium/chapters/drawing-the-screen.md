---
title: Drawing the screen
summary: How one function, render(), redraws the whole main screen after every change.
shots: 390-light-3-home-history
---
The app never patches the screen bit by bit. After any change (a day marked, a devotion switched, a backup restored), it calls [[render]], which redraws the whole main screen from `state`:

| Step | Function | Draws |
|---|---|---|
| 1 | [[syncView]] | Chooses which year and month the crown shows: today's, unless you've chosen another for this devotion. |
| 2 | [[drawKind]] | The eyebrow, the switch, the Start button, the Shroud button's title. |
| 3 | [[drawIntent]] | The intention card, or the "Begin" card if nothing's begun. |
| 4 | [[drawCrown]] | The crown of thorns and its beads. |
| 5 | [[drawNav]] | The year tabs and month rings under it. |
| 6 | [[drawStats]] | Days prayed, days in a row, the percentage, the expected finish. |
| 7 | [[drawNote]] | The gentle note about missed days. |
| 8 | [[drawHistory]] | Every devotion begun. |
| 9 | [[checkAch]], [[drawAchCard]] | Any achievement newly earned, and the achievements card. |

Drawing everything takes a few milliseconds even with twelve years of history, so there's no need to work out what changed. It also means the screen can never disagree with the saved data: whatever `state` says is what you see.

## Which devotion is on show

Two variables decide what's drawn: `kind` (`"one"` or `"twelve"`, whichever half of the switch is crimson) and `state.current[kind]`, the id of the devotion of that kind on show. [[current]] combines them and returns that devotion, or `null` before one is begun. Almost every function starts with `const c = current()`.

## Sheets have their own

Today's Prayers, the Shroud and the achievements each have their own draw function ([[drawPrayers]], [[drawShroud]], [[openAch]]), called when they're opened. Today's Prayers is redrawn in place after each tap, keeping its open sections and scroll ([[redrawKeepingPlace]]).

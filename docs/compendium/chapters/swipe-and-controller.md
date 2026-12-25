---
title: Swiping and the game controller
summary: Three ways to move through the prayers (tap, swipe, controller), and how they all come down to one function.
---
Every way of moving through the prayers ends at [[setRow]], which sets how many icons of a step are lit, saves it, redraws the sheet without losing your place, and moves on to the next prayer when a row fills. [[stepBead]] is one step forward or back from wherever you are.

| Way | Forward | Back |
|---|---|---|
| Tap | the next icon, or **Prayed ›** | the newest lit icon, or **‹ Back** |
| Swipe the next-prayer box | left | right |
| Game controller | ✕ or D-pad → | ○ or D-pad ← |
| Keyboard | Enter on an icon | Enter on the newest lit icon |

## Swiping

A touch on the next-prayer box records where it started. Once the finger has moved 8 px, the direction is decided: mostly sideways is a swipe, mostly up or down is left to the page to scroll, so reading the long prayers is never interrupted. While swiping, the box follows the finger at half the distance and fades a little; let go after 50 px or more and it moves on or back ([[endSwipe]]), otherwise it springs back.

Going back from the first icon of a prayer crosses into the prayer before it, which opens and is brought to the top.

## The game controller

[[src/js/prayers/0540-game-controller.js]] lets the prayers be said with a PlayStation-style controller in hand and the phone propped up. Browsers only reveal a controller after its first button press, and offer no events for buttons, so the app reads the controller about 60 times a second (`poll` in [[src/js/prayers/0540-game-controller.js]]) and acts when a button has just gone down.

What ✕ does depends on what's in front (`act`):

| On screen | ✕ |
|---|---|
| the main screen | opens Today's Prayers at the prayer you're on |
| the prayers, with the current prayer closed | opens it (so you see a prayer before it's counted) |
| the prayers | the next icon; with every step done, presses the mark button |
| the achievements pop-up, Deo gratias | its OK button |
| any other pop-up | nothing: a choice like restoring a backup is never made by a stray press |

The **right stick** scrolls whatever is under the middle of the screen, faster the further it's pushed (the speed rises with the square of the tilt, beyond a 22 % dead zone for a stick that never quite rests at the centre).

**One press, counted once.** Some phones also turn controller buttons into key presses or clicks. For 250 ms after a controller press those echoes are stopped, so one ✕ can never count two prayers.

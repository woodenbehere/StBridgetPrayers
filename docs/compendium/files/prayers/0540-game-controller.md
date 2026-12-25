---
title: The game controller
summary: Praying with a PlayStation or other controller: ✕ on, ○ back, the right stick scrolls.
---
Added so the prayers can be said with a controller in hand, the phone propped up. See [[swipe-and-controller]].

@@ ^
The opening comment is the summary: **✕** (or D-pad →) is "Amen, on to the next prayer"; **○** (or D-pad ←) goes back one; the **right stick** (or holding D-pad up or down) scrolls; ✕ also closes an achievement or celebration card. Browsers only reveal a controller after its first button press, for privacy.

@@ "(() => {"
Everything is inside one function that runs at once, so its many small names stay private. If the browser has no controller support at all, it stops here.

The constants: which buttons mean on and back (in the standard layout, 0 is ✕ and 15 is D-pad right; 1 is ○ and 14 is D-pad left), a 250 ms window for telling one press from two, and the stick's dead zone (22 % of its travel ignored, since a resting stick is never exactly centred) and top speed (about 1,500 px a second).

@@ "// Some phones also turn"
**One press, counted once.** Some phones also turn a controller's buttons into key presses (Enter, arrows) or clicks. Within 250 ms of a controller press, those echoes are stopped before the app sees them; and a controller press soon after such a key is ignored. Without this, one ✕ could count two prayers.

@@ "function act(dir)"
**`act(dir)`**: nothing while typing in a box or with the app in the background. It looks at what's in the middle of the screen:
- **the main screen** (nothing on top): ✕ opens Today's Prayers at the prayer you're on ([[openPrayers]], [[padReveal]]);
- **another pop-up**: ✕ presses its OK button if it has one (the earned-achievements pop-up and Deo gratias). Others, like restoring a backup, have no default, so a stray press can't choose for you;
- **the prayer sheet**: [[padStep]].

`fire` runs it and takes the focus off any button, so a later Enter can't press that button again.

@@ "const canScroll"
**The right stick scrolls** what's under the middle of the screen if it's too long to fit, else the open sheet, else the page; never the lock screen. The speed rises with the square of the tilt beyond the dead zone, so small tilts are fine control and full tilt is fast; fractions of a pixel are carried over so slow scrolling stays smooth.

@@ "function poll()"
**`poll()`**, about 60 times a second while a controller is connected: reads every pad's buttons, compares them with last time, and fires on a button that has just gone down (not one being held). Holding D-pad up or down counts as a firm stick tilt. When the controller disconnects, polling stops by itself.

@@ "addEventListener('gamepadconnected'"
**Connecting** says "Controller ready. Press ✕ for the next prayer" and starts polling; a controller already connected when the app opens starts it too.

---
title: The smoke test
summary: Opens the real app in headless Chrome at three widths, light and dark, and walks through it the way it's used.
---
A "smoke test" is the quick check that nothing is on fire: it doesn't test every case, but it uses the app the way a person does and fails on any script error. It also takes the screenshots this book shows. See [[build-and-tools]].

@@ ^
**Finding a browser.** It loads Playwright (a library that drives a real browser) and finds Chrome, then decides where the screenshots go (`smoke-out/`, or `--out=DIR`).

@@ "const TYPES ="
**A tiny web server** for the repo, so the page, the service worker and the manifest load as they would from GitHub Pages, not as a file (a page opened as a file can't register a service worker).

@@ "const browser ="
**Three widths, two themes**: 344 px (a Samsung Fold, folded), 390 px (an iPhone) and 884 px (the Fold unfolded), each in light and dark, six runs in all. Google Fonts are blocked (the test shouldn't depend on the network), page errors and console errors are collected as problems, and `tap` clicks with a real click event, which also works on the crown's beads (they're SVG, which has no `.click()`).

@@ "const hasPin ="
**The PIN.** A fresh phone has no PIN, so the app asks to create one: the test enters 1 2 3 4 twice, waiting for the app's own 140 ms pause after the fourth digit ([[press]]), checks the lock screen has gone, and checks the footer shows the version from `sw.js`.

@@ "await step('start a new year'"
**Starting a year**: opens the new-devotion dialog, writes an intention, begins, and taps today's bead, then checks one day is counted ([[days/0420-new-devotion.js]], [[onBead]]).

@@ "/* sample history"
**Sample history** (made-up, generic text, never anyone's real prayers): a one-year devotion 120 days in, with three missed days, one of them made up, and two reflections; a twelve-year devotion just past its first year; a finished year from two years ago; two journal entries. It's written straight into the saved data, the page is reloaded and unlocked with the PIN, and the "You've already earned…" pop-up is photographed and closed. The `flags` mark the Shroud and Latin as already seen, so their achievement pop-ups don't cover later screenshots.

@@ "await step('a prayed day'"
**The screens, one by one**, each with a screenshot:
- a prayed day's pop-up, from a crimson bead;
- **Today's Prayers**: opens the first prayer and presses **Prayed ›** four times, then checks the counts are exactly "First Prayer done, Our Father of the Second said"; switches to Latin and back; closes and reopens to check it picks up at the Second Prayer ([[resumePlace]]);
- the Shroud, the achievements, the twelve-year devotion (checking the switch shows the right one) and the intentions journal.

@@ "await ctx.close();"
After the six runs, any problem fails the test with a list of what went wrong and where.

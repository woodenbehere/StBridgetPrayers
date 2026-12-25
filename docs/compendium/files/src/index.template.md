---
title: The page
summary: The head, the main screen's markup, the lock screen and every pop-up, with the places the build fills in.
shots: 390-light-3-home-history
---
The one page the whole app lives in. The build ([[tools/build.mjs]]) fills in three places: the stylesheet at `/*@@CSS@@*/`, the script at `/*@@JS@@*/`, and the version in the footer at `@@VERSION@@`. Everything the app shows later is either in this markup already (hidden until needed) or drawn into one of its empty boxes by the script.

@@ ^
**The head.** The viewport line with `viewport-fit=cover` lets the page use the whole screen of a phone with a notch, and the safe-area padding keeps text clear of it. The manifest and the icons make it installable ([[manifest.webmanifest]]); `theme-color` tints the phone's status bar crimson; the Apple lines make it behave as an app when added to an iPhone's home screen. A tiny first stylesheet (box sizing, `[hidden]` always wins) is there before the fonts load. The fonts are **Cinzel** (the carved capitals of the headings), **EB Garamond** (the prayers) and **Jost** (buttons and labels).

@@ "<body class="locked">"
**The main screen.** The body starts `locked`, so the page is blurred behind the PIN until it's unlocked ([[app/0940-pin-lock.js]]). The header holds the eyebrow line, the title and four round buttons: **Install** (hidden until it can be offered, [[app/0930-install.js]]), the padlock, the journal and the theme.

@@ "<div class="seg" id="kindSeg""
**The devotion switch**, One year / Twelve years ([[home/0340-devotion-switch-and-render.js]]).

@@ "<div class="cols">"
**Two columns** (one on a phone; side by side on an unfolded Fold or a tablet, see [[styles-and-themes]]):
- **left**: the year tabs (twelve years only), the crown of thorns (`#crown`, an empty SVG that [[drawCrown]] fills), the month rings and the legend;
- **right**: the intention card, the stats, the Shroud button, the missed-days note, **Today's Prayers** and **Start a New Year**, the achievements card, the backup and PIN links, and the history list.

Most of these are empty boxes with an `id`; [[render]] draws what goes in them.

@@ "<footer class="site-foot">"
**The footer**: the credits, the version (filled in by the build), Donate (Venmo) and the envelope that opens an email.

@@ "<div class="lock" id="lockScreen""
**The lock screen**: a medal with the gold cross, the title and message lines, four dots, the keypad, and **Forgot PIN?**. The note "This preview can't run the tracker…" shows only if the script never runs (an iPhone's file preview won't run scripts); the script hides it as its last start-up step ([[app/0950-start-up.js]]).

@@ "<div class="overlay" id="prayOverlay""
**Today's Prayers**: a header that stays put while the prayers scroll (title, English | Latin, a | A, ×) and an empty `#prayBody` that [[drawPrayers]] fills. See [[the-prayers-sheet]].

@@ "<div class="overlay" id="newOverlay""
**Begin a new year**: the two devotions to pick from, the intention box, chips from the journal, Cancel / Begin today ([[days/0420-new-devotion.js]]).

@@ "<div class="overlay" id="installOverlay""
**Add to your home screen**: the steps are written in by [[app/0930-install.js]] for an iPhone or other phones.

@@ "<div class="overlay" id="journalOverlay""
**The intentions journal**, **a reflection** (a lined notepad), **a prayed day**, **a missed day**, **restoring a backup** (what's in the file beside what's on the phone, before anything is replaced) and **reading a reflection**: the pop-ups of [[app/0920-intentions-journal.js]], [[days/0410-reflections.js]], [[days/0400-marking-days.js]] and [[app/0910-backup.js]].

@@ "<div class="overlay" id="shroudOverlay""
**The Shroud**: the count and bar, the frame that scrolls when zoomed with its empty SVG, the legend, − / +, and the box that explains a tapped region ([[shroud/0610-shroud-drawing.js]]).

@@ "<div class="overlay" id="achOverlay""
**Achievements**: the full list, one medal's details, and the "Achievement earned" pop-up ([[achievements/0720-medals.js]]); then **Deo gratias**, shown when a devotion is complete ([[celebrate]]).

@@ "<script>"
Where the build puts the whole script: all the files of `src/js`, joined in number order and run as one ([[code-layout]]).

---
title: Pop-up sheets and the prayer sections
summary: Every pop-up's backdrop and sheet, the prayer sheet's header, and the sections that open and close.
shots: 390-light-5-prayers, 390-dark-5-prayers
---
@@ ^
**Pop-ups**: a dark see-through backdrop over the whole screen, and a **sheet** pinned to the bottom of it, up to 680 px wide, rounded at the top, scrolling if its contents are long. They appear and disappear at once: there's no slide or fade. The header (`.sheet-head`) stays at the top of the sheet while its contents scroll (`position: sticky`).

@@ ".size-btns {"
**The prayer sheet's header controls**: the **a | A** pair and the **English | Latin** pill, whose chosen half is crimson. Then the blue "Praying for" box.

@@ "/* the prayers fill the whole screen */"
**Full screen**: the prayer sheet alone takes the whole screen, with no rounded corners and no width limit, so nothing is wasted on an unfolded Fold. Its height is fixed (not just "at most"), so opening and closing sections doesn't change it, which keeps [[alignTo]] accurate.

@@ "details.psec {"
**The sections**: each prayer is a `<details>` with its heading as the `<summary>`, a round badge (gold with the number, or a crimson outline with ✝ or ★), and + / – on the right (drawn with `::after`, so it changes as soon as the section opens). A **done** section turns crimson: its heading, its text and its badge ([[applyProgress]]).

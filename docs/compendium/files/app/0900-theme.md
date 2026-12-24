---
title: The theme
summary: Auto, Light or Dark, remembered.
---
@@ ^
**`theme`**: `auto` (follow the phone), `light` or `dark`, remembered under `stbridget-theme`.

@@ applyTheme
**`applyTheme()`**: for Auto, removes `data-theme` from the page, so the stylesheet's "if the phone is in dark mode" rule decides; otherwise sets it, which the stylesheet's other two rules follow ([[src/css/0010-theme-and-layout.css]]). The button shows the current choice.

@@ "$('themeBtn').onclick = () => {"
**The button** cycles Auto → Light → Dark → Auto. The theme is applied as soon as the script runs.

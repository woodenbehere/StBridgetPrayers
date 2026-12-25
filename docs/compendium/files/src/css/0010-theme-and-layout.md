---
title: Colours, themes and layout
summary: The palette in light and dark, the fonts, and the one-column / two-column layout.
shots: 390-light-3-home-history, 884-light-3-home-history
---
The foundation every other stylesheet builds on. See [[styles-and-themes]].

@@ ^
**The palette** as CSS variables: linen (`--bg`), parchment (`--paper`), ink, the crimson family (`--crimson`, `--crimson-deep`, `--crimson-light`), **Swedish blue** (`--blue`, for today's bead and links), gold, the colours of the beads and the thorns, and the note colours. Everything else uses these names, never a colour directly, which is what makes dark mode a matter of swapping values. The three font families are named here too: Cinzel for display, EB Garamond for the prayers, Jost for the interface.

@@ "@media (prefers-color-scheme: dark)"
**Dark mode**, twice over: once for "Auto" when the phone is in dark mode (`:not([data-theme="light"])`, so choosing Light still wins), and once for choosing Dark by hand (`[data-theme="dark"]`, set by [[applyTheme]]). The dark values aren't just inverted: the crimson and blue are lighter so they read on near-black, and the paper is a warm dark brown rather than grey.

@@ "body {"
**The page**: one column up to 560 px wide, centred, with side padding that grows into a phone's rounded corners (`safe-area-inset`).

@@ "@media (min-width: 760px)"
**Unfolded**: on an unfolded Fold or a tablet the page widens to 1000 px and becomes two columns, the crown on the left (it stays in place, `position: sticky`, while the right column scrolls) and the cards on the right.

@@ "button {"
**Buttons, focus and the header**: a blue focus ring for keyboard users, the eyebrow line in small crimson capitals, the title in Cinzel sized by the screen's width (`clamp`), and the round header buttons (44 px, a comfortable thumb target). The Install button is crimson so it stands out.

@@ "/* small phones: the header buttons shrink */"
**Small phones**: under 430 px the Install button shows only its icon; under 360 px the header buttons shrink to 40 px and sit closer together.

@@ "/* when the phone asks for less motion: no animations or transitions anywhere */"
**Reduced motion**: if the phone asks for less motion, every animation and transition in the app is switched off. `!important` lets this one rule win over all the others, wherever they are.

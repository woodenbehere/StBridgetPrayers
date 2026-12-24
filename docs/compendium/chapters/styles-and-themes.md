---
title: Colours, themes and the stylesheets
summary: The crimson, linen and Swedish blue of the app, light and dark, and how the 11 stylesheets divide the page.
---
## Colours by name

Every colour the app uses is a **custom property** set once at the top of [[src/css/0010-theme-and-layout.css]]: `--crimson` for prayed days and finished prayers, `--blue` (a Swedish blue, for Saint Bridget) for today and links, `--gold` for made-up days, stars and medals, `--bg` the linen of the page, `--bead` and `--bead-edge` for beads not yet prayed, `--thorn` for the crown. Rules elsewhere say `color: var(--crimson)`, never the colour itself, so a theme only has to change the properties.

| | Light | Dark |
|---|---|---|
| Page | linen `#f3eee5` | near-black `#141013` |
| Crimson | `#8c1c2b` | a brighter `#d2404f` |
| Bead | `#ebe3d6` | `#2c2427` |

## Three ways to choose

The theme button cycles **Auto**, **Light** and **Dark** ([[applyTheme]]):
- **Auto** removes `data-theme` from the page, so `@media (prefers-color-scheme: dark)` follows the phone's setting;
- **Light** sets `data-theme="light"`, which that media rule is written to skip (`:root:not([data-theme='light'])`);
- **Dark** sets `data-theme="dark"`, which has its own copy of the dark colours, so it works whatever the phone says.

## Fonts

Three families: **Cinzel** (Roman capitals, for the titles), **EB Garamond** (the prayers and body text) and **Jost** (buttons and small labels). Each falls back to a similar font on the phone if Google Fonts can't be reached, and the service worker keeps them for offline use.

## Layout

One centred column on a phone. On a wide screen (an unfolded Fold, a tablet: 760 px and up) the main screen becomes two columns, the crown on one side and the cards on the other. The prayer sheet always fills the whole screen.

Motion is kept gentle, and the falling petals, pops and glows are switched off when the phone asks for reduced motion.

## The stylesheets

They're joined in number order, and later rules win over earlier ones, so the order matters:

| File | Styles |
|---|---|
| 0010 | colours, themes, fonts, the page and header |
| 0020 | the devotion switch and the intention card |
| 0030 | the crown of thorns, beads, month rings and year tabs |
| 0040 | the numbers, buttons and History |
| 0050 | sheets and pop-ups, and the prayers in them |
| 0060 | icon rows and the next-prayer box |
| 0070 | petals and the toast |
| 0080 | the PIN lock |
| 0090 | the footer, the journal, reflections |
| 0100 | the Shroud |
| 0110 | the achievements |

---
title: Welcome to the compendium
summary: What this book is, how it's organised, and the quickest ways to find your way around.
shots: 390-light-3-home-history
---
This compendium is a companion to **The St Bridget Prayers**. It holds every line of the app's code and explains what it does, from the first bead on the crown of thorns to the 5,475 marks on the Shroud and the medal for twelve years complete.

It's built from the app's own source files each time the app is released, so the code you read here is always the code that's running on your phone. When a file changes, any explanation written for the old version is flagged **needs review** until it has been re-read and updated.

## How the book is organised

The book follows the app, not the folders on disk, though the two mostly line up:

| Part | What's in it |
|---|---|
| 📖 **Start here** | What the app does, how the code is laid out, how it's built, and a short primer on the JavaScript it uses. |
| 🧱 **Foundations** | The saved data, how days are numbered across a year or twelve, and how the main screen is drawn. |
| 📜 **The words** | Both devotions in English and Latin, and where the words come from. |
| 👑 **The year-long tracking** | The crown of thorns, the month rings and year tabs, and marking, making up and unmarking days. |
| 🙏 **Praying** | Today's Prayers: the sections, the rows of icons, swiping, the game controller, the crimson progress and picking up where you left off. |
| ✝️ **The Shroud** | The 5,475 marks and how they light. |
| 🏅 **Achievements** | The 39 medals and how each is earned. |
| 🔒 **Around the app** | Pop-ups, the journal, backups, the PIN lock, installing and working offline. |
| 🎨 **The look** | The colours in light and dark, and every stylesheet. |

Each part opens with **concept chapters** that explain how that area works overall, followed by its **folders**. Each folder lists its files in the order they run, and every file has its own page.

## Reading a file

A file's page shows the code on the left (or on top, on a phone) and the explanation beside it. Each explanation block covers the lines from where it starts to where the next one begins; tap a block to jump to its lines. Names in the code are links: tap `markToday` anywhere to see where it's defined and every place that uses it.

Screenshots taken by the smoke test, with a made-up sample history (120 days into a year, three days missed and one made up), sit beside the code that draws them.

## Live examples

Some chapters have **live examples**: a piece of the app's real code in an editor, with what it does shown underneath. Change a number, a colour or a step, and the result updates as you type.

- **The top part** is the app's own code, copied from its file on every release (the names link to it). **Below `Try it`** is a little code that uses it and shows the result: a drawing, a table, or text. You can change either part.
- **Your edits are kept** on this device until you press **Reset**. The **Live examples** page in the appendices lists every example and marks the ones you've changed.
- **Mistakes are safe.** Each run happens in a sealed-off worker that can't touch the app, this page or your saved prayers, and is stopped after a few seconds. A mistake shows its message and the line it's on.
- **Things to try** under each example suggests edits worth making.

Here's the first one. Every prayer in Today's Prayers has a row of small pictures: praying hands for the Our Father, a rose for the Hail Mary, and a picture for the prayer itself. They're SVG drawings kept as text in [[BD_ICON]].

```try
id: first-icons
title: Your first edit: the icons of the prayers
kind: art
show: BD_ICON
ideas: In the praying hands, change `scale(.7)` to `scale(.85)` and see the hands grow inside the circle | Draw the chalice and the dove too: add `'chalice', 'dove'` to the list | Change `r="24"` to `r="18"` for a smaller circle behind the hands
---
for (const name of ['of', 'hm', 'crown', 'nails', 'heartFlame'])
  svg(BD_ICON[name], { width: 84, caption: name });
```

## Finding your way

- **Search** (the magnifying glass) finds any function, file or chapter by name.
- **The code map** in the appendices lists every file with every name defined in it.
- **Optimizations & corrections** lists problems found in the code. The twelve found while writing this book were fixed in v24; new findings go there.

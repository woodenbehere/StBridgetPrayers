---
title: How the code is laid out
summary: One page built from 35 small script files that run as a single script, and why it's done that way.
---
The app is one web page, `index.html`, with everything inside it: the markup, the styles and the script. That is what GitHub Pages serves and what your phone saves for offline use. But nobody edits `index.html` directly. It is **built** from the files in `src/` ([[build-and-tools|The build and the tools]]).

## The source folders

| Folder | What's in it |
|---|---|
| `src/index.template.html` | The page: the head, and all the markup for the cards, the sheets and the pop-ups. |
| `src/css/` | The styles, 11 files, one per part of the page, joined in number order. |
| `src/js/data/` | The words: both devotions in English and in Latin, and the source links. |
| `src/js/core/` | The two devotions' settings, the saved data, and the date and count helpers. |
| `src/js/crown/` | The crown of thorns, the month rings and the year tabs. |
| `src/js/home/` | The main screen's cards, the devotion switch, and `render()`. |
| `src/js/days/` | Tapping a day: marking, making up, unmarking, reflections; beginning a devotion. |
| `src/js/prayers/` | Today's Prayers: sections, icons, swiping, the controller, crimson progress, resuming, size and Latin. |
| `src/js/shroud/` | The Shroud and its 5,475 marks. |
| `src/js/achievements/` | The 39 achievements and their medals. |
| `src/js/ui/` | Pop-ups, the toast message, rose petals, the celebration. |
| `src/js/app/` | Theme, backup, the journal, install, the PIN lock and start-up. |
| `src/types/app.d.ts` | A description of the saved data, for VS Code's autocomplete. |

## One script in many files

Every script file is named `NNNN-name.js`. The build joins them **in order of that number, across all folders**, into one script. So `data/0010-prayers-english.js` runs first, `core/0100-settings-and-state.js` next, and `app/0950-start-up.js` last.

Because they become one script, they share **one scope**: a function defined in `core/` can be called from `prayers/` with no `import`. This book and the code map list where every name is defined, and VS Code's "Go to definition" finds them too.

Order still matters for code that **runs at once** when the page loads, rather than inside a function. For example, [[src/js/prayers/0520-icon-rows.js]] reads today's taps from storage as soon as it runs, and [[src/js/app/0950-start-up.js]] draws the main screen, which needs everything before it.

Numbers go up in tens, so a new file can slot in between two others without renumbering anything.

## Data apart from code

The prayer texts live in `src/js/data/`, away from the code that uses them. To change the wording of a prayer, open [[src/js/data/0010-prayers-english.js]] and change the string. Nothing else needs to know.

## Generated files

- `index.html` is built from `src/`.
- `CODEMAP.md` lists every file and every function with links to their lines.
- `tools/globals.json` lists every top-level name, so the linter knows they're defined.
- `compendium/data/` is this book's contents.

All of them are rebuilt by the tools; editing them by hand would only be overwritten.

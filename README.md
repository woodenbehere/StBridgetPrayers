# The St Bridget Prayers

The Prayers of St. Bridget of Sweden for the phone: the **one-year devotion** (the 15 prayers, with 15 Our Fathers and 15 Hail Marys, every day for a year, honoring the 5,475 wounds) and the **twelve-year devotion** (the 7 prayers, every day for twelve years). Pray them prayer by prayer with icon rows and a swipeable next-prayer box (or a game controller), in English or Latin, and keep track on a crown of thorns with one bead per day. It also has the Shroud of 5,475 marks, achievements, reflections, an intentions journal and backups. Everything stays on the phone. It works offline, installs to the home screen, and is locked with a PIN.

Use it: https://woodenbehere.github.io/StBridgetPrayers/

Code Compendium (every line of the code explained, with live examples): https://woodenbehere.github.io/StBridgetPrayers/compendium/

Prayer texts: [theworkofgod.org](https://www.theworkofgod.org/Devotns/bridget.htm).

Jacoby / Parden Web Apps 2026

## Working on the code

The app is one page, `index.html`, but that file is **built** from the sources in `src/`. Edit `src/`, never `index.html`.

```
src/
  index.template.html      the page: head and all the markup
  css/NNNN-name.css        the styles, one file per part of the page
  js/data/                 the words: prayers in English and Latin, source links
  js/core/                 devotion settings, saved data, dates and counts
  js/crown/                the crown of thorns and the month / year tabs
  js/home/                 the main screen's cards, the devotion switch and render()
  js/days/                 marking days, reflections, starting a new devotion
  js/prayers/              Today's Prayers: icon rows, swipe, controller, crimson progress, resume, size, Latin
  js/shroud/               the Shroud and its 5,475 marks
  js/achievements/         achievements and medals
  js/ui/                   pop-ups, toasts, petals, celebration
  js/app/                  theme, backup, journal, install, PIN lock, start-up
  types/app.d.ts           the shape of the saved data, for autocomplete
tools/                     build, code map, version bump, smoke test
CODEMAP.md                 every file and every function, with links (generated)
```

The script files all run in one shared scope, in the order of their numbers, exactly as if they were one script. So a function in `home/` can call one in `prayers/` with no imports. Numbers go up in tens, so a new file can slot in between two others.

**[CODEMAP.md](CODEMAP.md)** lists every file and every top-level name with a link to its line. In VS Code, Ctrl+P and a file name, or Ctrl+Shift+O and a function name, gets you anywhere fast.

### In VS Code

Open the folder and accept the recommended extensions (Prettier and ESLint). Then:

- **Ctrl+Shift+B** builds `index.html`.
- **Terminal › Run Task** has the rest: unminified build for debugging, standalone copies, lint, code map, and a local server.
- Saving a `.js` or `.css` file formats it with Prettier.
- `index.html` and `CODEMAP.md` open read-only, as a reminder that they're generated.

### Commands

| Command | What it does |
|---|---|
| `node tools/build.mjs` | Build `index.html` (minified, names kept) |
| `node tools/build.mjs --dev` | Build it unminified, easier to debug in the browser |
| `node tools/build.mjs --copies` | Also write `dist/StBridgetPrayers-standalone.html` and `-blank.html` (open straight from the phone's files) |
| `node tools/version.mjs` | Bump the version (in `sw.js`; the footer follows) and rebuild |
| `node tools/codemap.mjs` | Refresh CODEMAP.md and the linter's list of names |
| `npx eslint src/js` | Lint: undefined names, duplicate keys and the like |
| `node tools/smoke.mjs` | Open the app at 344, 390 and 884 px in light and dark, load sample history and walk through it |

### Releasing a change

1. Edit `src/`.
2. `node tools/version.mjs` (bumps `sw.js` and rebuilds).
3. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/smoke.mjs`.
4. Add a line to `CHANGELOG.md`, commit and push. GitHub runs the same checks on every push.

### Where to change things

- **Prayer wording:** `src/js/data/0010-prayers-english.js` and `0020-prayers-latin.js`.
- **Prayer names in the headings:** the `title` of each prayer in those same files.
- **Icons for each prayer:** `src/js/prayers/0510-icons.js` (`BD_ICON` pictures, `BD_MOTIF` which picture goes with which prayer).
- **The Shroud's regions and which prayer each opens:** `SHROUD_REGIONS` in `src/js/shroud/0600-shroud-marks.js`.
- **Achievements:** `ACHIEVEMENTS` in `src/js/achievements/0700-achievement-list.js`.
- **Colours and fonts:** `src/css/0010-theme-and-layout.css`.
- **Footer:** `src/index.template.html` (the version is filled in by the build).

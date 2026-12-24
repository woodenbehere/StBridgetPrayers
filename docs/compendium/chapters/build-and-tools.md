---
title: The build and the tools
summary: How index.html is made from src/, how the version is kept in one place, and the checks run before every release.
---
Everything here runs with Node.js, from the project folder. In VS Code, **Ctrl+Shift+B** runs the build, and **Terminal › Run Task** lists the rest.

## Building

[[tools/build.mjs]] reads `src/index.template.html`, puts the joined stylesheets where the template says `/*@@CSS@@*/` and the joined script where it says `/*@@JS@@*/`, and writes `index.html`.

The published page is **minified**: spaces, line breaks and comments are removed by esbuild, but **names are kept**, so the browser's console can still reach `state`, `count()` or `drawCrown()` when something needs looking into. `node tools/build.mjs --dev` writes it unminified instead, which is easier to read in the browser's debugger.

`node tools/build.mjs --copies` also writes two **standalone copies** to `dist/`: one file that works opened straight from the phone's files, with the icons inside it and no manifest. This app never asks for a PIN until you choose one, so the **blank** copy is the same file under a second name.

## One version number

The version lives in exactly one place: `VERSION = "stbridget-v23"` in [[sw.js]], the service worker. Changing it is what makes phones fetch the new page. The build copies the number into the footer (`v@@VERSION@@` in the template), so the two can't drift apart. [[tools/version.mjs]] bumps it and rebuilds in one step.

## Checks

| Command | What it checks |
|---|---|
| `node tools/build.mjs --check` | That `index.html` matches `src/`. Fails if someone edited `index.html` by hand, or forgot to rebuild. |
| `npx eslint src/js` | Names used but never defined, duplicate keys, and the like. Because every file shares one scope, the linter is given the list of every top-level name (from `tools/globals.json`). |
| `node tools/smoke.mjs` | Opens the app in a real (headless) Chrome at 344, 390 and 884 pixels wide, in light and dark. It begins a year, taps today's bead, loads a sample history, reloads and unlocks with a PIN, taps through a prayer, switches to Latin, checks resuming, and opens the Shroud, the achievements, the twelve years and the journal. Any script error fails it. The screenshots in this book come from it. |
| `node tools/compendium.mjs --check` | That this book is up to date, and that no explanation is out of date with its code. |
| `node tools/try-check.js` | That every live example in this book runs. |

GitHub runs the same checks on every push ([[.github/workflows/check.yml]]), so a mistake shows up as a red ✗ on the commit.

## Releasing

1. Edit `src/`.
2. `node tools/version.mjs` (bumps the version, rebuilds).
3. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/build.mjs --check`, `node tools/smoke.mjs`.
4. Update this compendium: `node tools/compendium.mjs --status` lists explanations that need review; rewrite them, accept them, rebuild.
5. Add a section to `CHANGELOG.md`, commit and push.
6. `node tools/build.mjs --copies` for the standalone and blank copies.

---
title: Types for the editor
summary: The shape of the saved data, so VS Code can autocomplete it.
---
@@ ^
TypeScript-style descriptions of what the app saves: a `Commitment` (one devotion, a year or twelve years, with its days prayed, days made up, when each day's prayers were begun, and reflections), a `JournalEntry`, the whole `AppState`, and `BeadState` (today's icon counts and when the first was tapped). The opening comment lists every key the app keeps in the phone's storage. See [[saved-data]].

Nothing runs from this file and the build ignores it. The comment `/** @type {AppState} */` above [[state]] tells VS Code to use it, so typing `state.` lists its fields, and hovering over one explains it.

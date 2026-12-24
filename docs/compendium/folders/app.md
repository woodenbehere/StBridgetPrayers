---
title: App
summary: The theme, backups, the intentions journal, installing, the PIN lock and start-up.
---
The parts around the prayers. See [[pin-backup-offline]].

| File | What it does |
|---|---|
| [[app/0900-theme.js]] | Auto / Light / Dark |
| [[app/0910-backup.js]] | save a backup file, restore one |
| [[app/0920-intentions-journal.js]] | the intentions journal |
| [[app/0930-install.js]] | the Install button and guide |
| [[app/0940-pin-lock.js]] | the PIN: creating, entering, changing, Forgot PIN, Clear history |
| [[app/0950-start-up.js]] | relocking after two minutes away, the first draw, the service worker |

The start-up file runs last of all the script files, because it draws the screen, and drawing needs everything else defined.

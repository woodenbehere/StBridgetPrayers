---
title: Backups
summary: Saving everything to a file, and restoring from one.
---
Everything lives only on the phone, so a backup file is the way to move to a new phone or recover from a cleared browser. See [[pin-backup-offline]].

@@ ^
**Save a backup**: the whole saved state (every devotion, reflection, journal entry and achievement) as a readable JSON file named with today's date (`st-bridget-backup-2026-12-24.json`), downloaded by a link that's made, clicked and removed. The PIN and the theme aren't in it.

@@ "$('importBtn').onclick = () => $('importFile').click();"
**Restore a backup**: opens the phone's file picker (a hidden file input).

@@ "$('importFile').onchange = e => {"
**Reading it**: if the file is a St Bridget backup (it has a list of devotions), it **replaces everything** on the phone at once, opens on the devotion it was last showing, saves and redraws. Anything else gets "That file isn't a St Bridget backup" and changes nothing. It doesn't ask first, or say what the file contains: see [Optimizations & corrections](#/issues).

---
title: Backups
summary: Saving everything to a file, and restoring from one after saying what's in it.
---
Everything lives only on the phone, so a backup file is the way to move to a new phone or recover from a cleared browser. See [[pin-backup-offline]].

@@ ^
**Save a backup**: the whole saved state (every devotion, reflection, journal entry and achievement), plus the look (`settings`: theme, language and text size), as a readable JSON file named with today's date (`st-bridget-backup-2026-12-24.json`), downloaded by a link that's made, clicked and removed. The PIN is never in it.

@@ "$('importBtn').onclick = () => $('importFile').click();"
**Restore a backup**: opens the phone's file picker (a hidden file input).

@@ backupSummary
**`backupSummary(d)`**: one line about a backup or the phone: "2 devotions · 214 days prayed · 3 intentions in the journal · saved Tue, Nov 3, 2026".

@@ "$('importFile').onchange = e => {"
**Reading it**: if the file is a St Bridget backup (it has a list of devotions), nothing changes yet: the **Restore this backup?** pop-up says what's in the file beside what's on the phone now, and that replacing can't be undone. Anything else gets "That file isn't a St Bridget backup" and changes nothing.

@@ "$('restoreNo').onclick = () => {"
**Keep what's here** closes it. **Save a backup of this phone first** downloads one, and leaves the pop-up open.

@@ "$('restoreYes').onclick = () => {"
**Replace with backup**: the file's data replaces everything on the phone, opening on the devotion it was last showing. Today's taps and progress are cleared ([[clearDayKeys]]), and the backup's theme, language and text size are applied if it has them (older backups don't). Then it saves and redraws.

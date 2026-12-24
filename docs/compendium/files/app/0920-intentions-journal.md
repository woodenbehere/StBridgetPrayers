---
title: The intentions journal
summary: Intentions saved for later, edited, deleted, and started.
shots: 390-light-10-journal
---
@@ ^
**`journal()`**: the list of entries, made if a backup from before the journal didn't have one. **`jEdit`**, **`jDel`**: the entry being edited, or asking to be deleted.

@@ drawJournal
**`drawJournal()`**: two lists, newest first: **Waiting to be prayed** (with Start, Edit, Delete) and **Already prayed** (entries a devotion was begun from, with when, and "Completed" once that devotion is). An entry being edited becomes a text box; one being deleted asks "Delete this entry?" with Keep it / Delete.

@@ "$('journalBtn').onclick = () => {"
**The journal button** in the header opens it; **Add to journal** saves a new entry (an empty box just gets the focus back).

@@ "$('journalList').addEventListener('click', e => {"
**The entry's links**: **Start** opens "Begin a new year" with the entry's words and remembers which entry it was ([[openNew]]); **Edit** / **Save** / **Cancel**; **Delete**, which asks first.

---
title: Beginning a devotion
summary: Choosing one year or twelve, writing the intention, or starting from the journal.
---
@@ ^
**`pickedJournal`**, **`newKind`**: the journal entry chosen (if any) and the devotion chosen in the dialog.

@@ drawNewPick
**`drawNewPick()`**: the intentions waiting in the journal, as chips under the text box. Tapping one fills in the intention; tapping it again clears it.

@@ drawNewKind
**`drawNewKind()`**: which devotion is chosen, the title to match, "Starting today, …", and, if a devotion of that kind is in progress, a reassurance that it stays in the list and can be resumed.

@@ openNew
**`openNew(text, jid)`**: opens the dialog on the devotion being shown, with the text box empty, or filled from a journal entry ("Start" in the journal passes its text and id).

@@ "$('newBtn').onclick = () => openNew();"
The buttons: Start a New Year, the two devotion cards, the journal chips, Cancel.

@@ "$('newGo').onclick = () => {"
**Begin today** creates the devotion (see [[saved-data]] for its shape) with today as day 1, marks the journal entry it came from as used (it moves to "Already prayed" in the journal), makes it the one shown and the default, saves, redraws, and says to tap today's bead after praying.

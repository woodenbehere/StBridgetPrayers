---
title: Reflections
summary: Writing, reading, editing and deleting a reflection on a prayed day.
shots: 390-light-4-day
---
A reflection is a few words about a day's prayers, kept with that day. Days that have one show a gold star on the crown.

@@ ^
**`drawDayRefl()`**: in a prayed day's pop-up, either the reflection (with View, Edit and Delete) or the **Add reflection** button.

@@ reflDelArmed
**`openRefl()`**: the lined notepad, with the intention and when it was last saved above it, and Delete if there's something to delete. The day's pop-up closes behind it.

@@ "$('dayRefBtn').onclick = openRefl;"
**Add** and **Edit** both open the notepad; **View** shows the reflection by itself in larger type. Closing it returns to the day.

@@ "$('reflDel').onclick = () => {"
**Deleting** asks twice in both places: "Delete" becomes "Tap again to delete" in the day's pop-up, and in the notepad "Delete reflection" becomes "Tap again to delete this reflection".

@@ "$('reflCancel').onclick = () => {"
**Cancel** goes back to the day. **Save** keeps the text with the time; saving an empty notepad removes the reflection.

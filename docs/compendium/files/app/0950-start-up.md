---
title: Start-up
summary: Relocking after two minutes away, the first draw, and offline support.
---
The last script file: everything above has been defined, so now the app can start.

@@ ^
**Coming back to the app**: when it goes to the background, the time is noted. When it comes back, after more than two minutes it locks again. The screen is always redrawn, so a day that changed while the app was away (overnight) shows correctly; the crown turns back to today's month only after those two minutes or when the day has changed, so a quick glance at another app doesn't lose the month you were looking at.

@@ "render();"
**Start**: draw the main screen, show the lock, and hide the "this preview can't run" note, which can only be seen if the script never gets this far.

@@ "if ('serviceWorker' in navigator && (location.protocol === '"
**Offline**: register the service worker ([[sw.js]]) once the page has loaded, but only from a web address (a page opened as a file can't have one). Then ask the browser to keep the app's storage even when the phone is short of space (`storage.persist`), so the prayers aren't cleared to make room.

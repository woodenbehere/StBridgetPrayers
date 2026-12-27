---
title: The service worker
summary: Keeps the app working offline, and brings in each new version.
---
A service worker is a small script the browser keeps beside the page. It sees every request the app makes and can answer from a saved copy, which is how the app opens with no signal. It's registered by [[app/0950-start-up.js]].

@@ ^
**`VERSION`** is the one place the version number lives: the build copies it into the footer ([[build-and-tools]]). It's also the name of the cache, so a new version means a new, empty cache. **`CORE`** is what's saved on the first visit: the page, the manifest and the four icons.

@@ "self.addEventListener("install""
**Install**: save the core files, then take over at once (`skipWaiting`) instead of waiting for every open copy of the app to close.

@@ "self.addEventListener("activate""
**Activate**: delete this app's own older caches (names starting `stbridget-v`, checked by **`OWN_CACHE`**), and take charge of open pages straight away (`clients.claim`). All the Parden Web Apps share one address, `woodenbehere.github.io`, and so one set of caches; clearing only its own means an update to this app no longer deletes the other apps' offline copies, or the Code Compendium's.

@@ "self.addEventListener("fetch""
**Every request:**
- Anything that isn't a plain read (`GET`) is left alone.
- **The compendium** (this book, in `compendium/`) has its own service worker, so its requests are left to it.
- **The page itself** goes to the network first, so a new version shows up as soon as there's a signal; the fresh copy is saved for next time, and with no signal the saved copy is used.
- **Everything else from the app, and the Google fonts**: the saved copy answers at once, and a fresh copy is fetched in the background for next time ("stale while revalidate"). The fonts come from Google's servers, so they're saved too, or the prayers would fall back to plain fonts offline.

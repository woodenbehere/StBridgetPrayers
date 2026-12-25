---
title: The PIN, backups and working offline
summary: What the PIN protects and what it doesn't, how a backup moves your prayers to a new phone, and how the app keeps working with no signal.
shots: 390-light-0-pin, 390-light-10-journal
---
## The PIN

The app opens behind a four-digit PIN once you've made one ([[src/js/app/0940-pin-lock.js]]). With no PIN yet, the padlock asks you to make one; nothing is locked until then.

!shot 390-light-0-pin | The PIN screen

The PIN itself is never saved. The app keeps a random **salt**, chosen when the PIN was made, and the **hash** of salt + PIN ([[hashPin]]): a long number that the same PIN always gives, but that can't be turned back into the PIN. To unlock, the typed PIN is hashed the same way and the two hashes compared.

That stops someone reading the PIN straight out of the browser's storage. But it is a **privacy screen, not a safe**. There are only 10,000 four-digit PINs, and the hash ([[h53]]) is built to be fast:

```try
id: pin-guess
title: How long it takes to try every PIN
kind: logic
show: h53, hashPin
ideas: Make each guess slower: hash 1,000 times in a loop inside `hashPin`, and time it again | Try a six-digit PIN: change `10000` to `1000000`
---
const salt = 'k3j9x', saved = hashPin('7391', salt);     // what a phone would have stored
const t0 = performance.now();
let found = null;
for (let n = 0; n < 10000 && !found; n++) {
  const pin = String(n).padStart(4, '0');
  if (hashPin(pin, salt) === saved) found = pin;
}
print(`Stored: ${saved}`);
print(`Found the PIN ${found} in ${(performance.now() - t0).toFixed(1)} ms`);
```

The prayers, intentions and reflections themselves are stored unencrypted, and the PIN screen says so when a PIN is made. The PIN keeps a curious person who picks up the phone out of the app; it doesn't protect against someone with the phone's storage. After two minutes in the background, the app locks again.

**Forgot PIN?** can't recover it (there's nothing to recover from). It offers to erase everything and start again, after which a backup can be restored. **Clear history** asks for the PIN first, so it can't be done by accident or by someone else.

## Backups

Everything lives on one phone. **Save a backup** downloads the whole saved state as a readable file (`st-bridget-backup-2026-12-24.json`); **Restore a backup** reads one back ([[src/js/app/0910-backup.js]]). That's how to move to a new phone, or recover after the browser's data is cleared. It includes the theme, language and text size, but never the PIN.

Restoring asks first: the **Restore this backup?** pop-up says what's in the file ("1 devotion · 214 days prayed · saved Tue, Nov 3, 2026") beside what's on the phone, offers to save a backup of the phone first, and only **Replace with backup** replaces anything. A backup also carries the theme, language and text size; never the PIN.

## The intentions journal

Intentions can be written down before they're prayed, then a devotion begun from one with **Start**. Entries move to "Already prayed" once begun, and show "Completed" when that devotion is ([[src/js/app/0920-intentions-journal.js]]).

!shot 390-light-10-journal | The journal, with one waiting intention and one already prayed

## Installing

On Android, the crimson **Install** button shows the browser's own install prompt. Safari on an iPhone has none, so the button shows the three steps (Share, Add to Home Screen, Add) instead ([[src/js/app/0930-install.js]]).

## Offline

[[sw.js]], the **service worker**, is a small script the browser keeps running for the app. The first visit saves the page, the manifest and the icons; after that:
- **the page**: the network is tried first, so an update shows up as soon as there's signal, and the saved copy is used when there isn't;
- **the icons and fonts**: the saved copy at once, refreshed in the background.

Every release changes `VERSION`, which makes the browser install the new worker, which deletes the old saved copies. The Code Compendium has its own worker, and the app's worker leaves its requests alone.

Finally, the app asks the browser to keep its storage even when the phone is short of space (`navigator.storage.persist`), so the prayers aren't cleared to make room.

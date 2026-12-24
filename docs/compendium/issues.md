Found by hand while writing this book (v23). None of these has been fixed yet: each says where to look and what could be done.

## [high] [Data safety] Restoring a backup replaces everything without asking
Choosing a file in **Restore a backup** replaces every devotion, reflection, journal entry and achievement on the phone at once ([[src/js/app/0910-backup.js]]). Picking last year's backup by mistake would silently wipe this year's prayers, and there's no undo.

**Fix:** before replacing, say what the file holds ("2 devotions, 214 days prayed, saved 3 Nov 2026") beside what's on the phone, and ask to confirm. Offering to save a backup of the current data first would make it safer still.

## [medium] [Achievements] "A Year Unbroken" counts made-up days
"A Year Unbroken" says "without missing a day", but [[achStats]] counts made-up days in the longest run, as does [[streak]] for "days in a row". A year with a dozen days made up later can earn it.

**Fix:** decide which is meant. If made-up days shouldn't count, skip days in `madeUp` when working out `longest` (and perhaps in `streak`), or reword the description.

## [medium] [Screen] An achievement pop-up covers the screen just opened
Opening the Shroud or switching to Latin for the first time earns an achievement ([[flagAch]]), and its pop-up opens at once on top of the Shroud or the prayers, hiding what was just opened.

**Fix:** queue these two and show them when the sheet is closed, or as a small toast instead of the full pop-up.

## [low] [Data] Clearing history and Forgot PIN leave some keys behind
**Clear history** and **Forgot PIN → Erase** delete the saved prayers ([[src/js/app/0940-pin-lock.js]]) but not today's taps (`-beads`), progress (`-progress`), language or text size. After clearing, a new devotion begun the same day can open with icons already lit from the old one's day. Backups, for their part, don't include the theme, PIN or language.

**Fix:** remove the `-beads` and `-progress` keys too when clearing. Whether language and size should go is a matter of taste.

## [low] [Achievements] Morning Offering and Night Watch use when a day was marked
They're judged by the time the day was **marked**, not prayed. Prayers said at 6:30 am but marked at 7:10 don't count, and marking at 9:05 pm something prayed earlier does.

**Fix:** accept this (the app can't know better), or count the time of the first icon tapped that day if one was saved.

## [low] [Screen] Coming back to the app always turns the crown to today
Whenever the app returns to the front ([[src/js/app/0950-start-up.js]]), the crown is reset to today's month, even after a few seconds away, so someone looking through an earlier month loses their place.

**Fix:** only reset when the day has changed, or after the same two minutes as the relock.

## [low] [Prayers] Finishing the prayers after the calendar has ended doesn't make up a day
Once day 365 (or 4,380) has passed, there's no today to mark, so lighting the last icon only says "All the prayers are prayed" ([[allPrayed]]). The earliest missed day still has to be marked by its button.

**Fix:** when the calendar has ended and days are missed, mark the earliest as made up (the same as the button below does).

## [low] [Dates] A year is 365 days, so leap years end a day short
[[YEAR_DAYS]] is a fixed 365. A year that includes 29 February ends the day before its anniversary, and the twelfth month is one day shorter than it looks. This is deliberate (it keeps 15 × 365 = 5,475 exact) but nowhere says so to the person praying.

**Fix:** keep it, and mention it in the twelfth month's caption or the story; or use real years and let the Shroud's count follow.

## [low] [Privacy] The PIN is a privacy screen, not encryption
The prayers are stored unencrypted, and all 10,000 PINs can be hashed in a few milliseconds ([[pin-backup-offline]] has a live example), so anyone with the phone's storage can read everything. The PIN screen is honest about forgetting, but not about this.

**Fix:** say so in the PIN help text. True protection would mean encrypting the data with a key from a longer passphrase, which a four-digit PIN can't provide.

## [low] [Speed] The achievement numbers are worked out twice on every redraw
[[checkAch]] and [[drawAchCard]] each call [[achStats]], which walks every day of every devotion, including twelve years of [[monthsOf]] and a Holy Week check for every year. With twelve years of history that's several thousand days, twice, after every tap.

**Fix:** work it out once in [[render]] and pass it to both.

## [low] [Tidiness] Leftovers from the Rose Garden app and unused pieces
- the controller looks for `#badgeOk`, which this app doesn't have ([[src/js/prayers/0540-game-controller.js]]);
- [[resumePlace]] tries `slot.closest('li')`, which never matches here;
- `rowBody` inside [[drawPrayers]] takes a `rub` parameter that is never passed, so `.prayer .rub` styles nothing;
- `.np-of`, `.prayer blockquote`, `.cross-line` and `.btn.blue` aren't used by any markup;
- [[bdIcon]] checks `code !== 'op'` after already handling `op`;
- [[drawCrown]]'s branch for no devotion sets `k` and never reads it.

**Fix:** remove them.

## [low] [Tidiness] Two groups of styles are in unexpected files
The reduced-motion rule is at the end of the achievements stylesheet ([[src/css/0110-achievements.css]]), and the small-screen header and month rules are in the footer and journal one ([[src/css/0090-footer-journal-reflections.css]]), because that's where they were added in the single file.

**Fix:** move each to the stylesheet of the part it styles. The order between them must be kept where a later rule overrides an earlier one.

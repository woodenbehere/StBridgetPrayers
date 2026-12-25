Found by hand while writing this book. The twelve problems found for v23 were all fixed in v24: restoring a backup now asks first, made-up days no longer keep a streak going, the Shroud and Latin medals wait until their sheet closes, clearing history clears today's taps too, Morning Offering goes by when the prayers were begun, the crown keeps its month after a quick switch away, finishing the prayers after the calendar has ended makes up a day, the leap-year short year is explained on the crown, the PIN screen says the data isn't encrypted, the achievement numbers are worked out once per redraw, and the leftovers and misplaced styles are gone.

## [low] [Tidiness] Two selectors still mention the removed `.rub` class
[[src/css/0050-sheets-and-prayers.css]] styles `details.psec .prayer p:not(.rub)`. Nothing draws `.rub` any more, so `:not(.rub)` always matches and does nothing. It was left in place because removing it would make those rules slightly weaker, and they might then lose to another rule.

**Fix:** replace `p:not(.rub)` with `p`, and check that the prayer text still looks the same in light and dark, including crimson when done.

---
title: The list of achievements
summary: The seven categories, all 39 achievements with their goals, and the date of Easter.
shots: 390-dark-8-achievements
---
See [[achievements|the achievements chapter]].

@@ ^
The opening comment: every achievement is worked out from your history, except two things history can't show (opening the Shroud, praying in Latin), and the date each was first earned is kept.

**`ACH_CATS`**: the seven categories and each one's medal picture: Beginnings (a cross), Faithfulness (a flame), The Wounds (a drop), The Crown (a crown), Feasts & Seasons (a star), Devotion (an open book), Twelve Years (a laurel round a cross).

@@ ACHIEVEMENTS
**`ACHIEVEMENTS`**: each has an `id` (how it's saved, so never renamed), its category, its name and description, a `goal`, and `v`, a small function that picks the number it's judged on from the statistics [[achStats]] works out. Earned when `v(S) >= goal`.

| Category | Achievements (goal) |
|---|---|
| Beginnings | The First Step (begin a devotion), The First Day, Morning Offering (marked before 7 AM), Night Watch (after 9 PM) |
| Faithfulness | days in a row: 3, 7, 15, 30, 40, 100, 182, 365 |
| The Wounds | 1,000 and 10,000 Our Fathers in all; a quarter, half, three quarters and all of the 5,475 wounds in one year; A Perfect Year (no day made up); Year upon Year (two years complete) |
| The Crown | full months of prayer: 1, 6, 12 |
| Feasts & Seasons | Good Friday, all of Holy Week, St. Bridget's feast (July 23), 52 Fridays |
| Devotion | making up a missed day; 1, 10 and 50 reflections; 5 journal entries; Lingua Latina; Before the Shroud |
| Twelve Years | years complete: 1, 3, 6, 9, 12 |

@@ easterOf
**`easterOf(y)`**: the date of Easter Sunday in year `y`, by the "anonymous Gregorian" method (also called Meeus/Jones/Butcher): a fixed sequence of whole-number divisions that follows the Church's rule, the first Sunday after the first full moon on or after the spring equinox, as the calendar tables reckon it. Good Friday is two days before; Palm Sunday seven. There's a live example in [[achievements|the achievements chapter]].

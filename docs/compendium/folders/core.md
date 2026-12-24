---
title: Core
summary: The two devotions' settings, the saved data, and the date and count helpers everything else uses.
---
The foundations. The chapters [[saved-data|The saved data]] and [[days-and-dates|Days and dates]] explain the ideas.

| File | What it holds |
|---|---|
| [[core/0100-settings-and-state.js]] | [[KINDS]] (one year: 15 prayers a day; twelve years: 7), small helpers like [[$]] and [[esc]], and [[state]], loaded from the phone's storage |
| [[core/0110-dates-and-counts.js]] | day numbers ([[dateOf]], [[todayIdx]]), counts, [[streak]], [[projected]], and the months of a year ([[monthsOf]]) |

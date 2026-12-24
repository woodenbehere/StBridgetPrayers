---
title: The prayers in English
summary: The Our Father, the Hail Mary, and both devotions word for word, with their headings and promises.
---
The words of the app. Everything here is text from theworkofgod.org (Saint Bridget's prayers), kept exactly as JD chose it, including the spellings "Nineth" and "Twelveth" in the headings. The names after each heading ("The Last Supper", "Furious Lions"…) were added for the app. See [[prayers-and-translations]].

@@ ^
The opening comment says how to edit safely: each paragraph is its own string in a list, and the quotes and commas must stay.

@@ PRAYERS
**`PRAYERS`** has the same shape for both devotions, so the code that draws the sheet ([[drawPrayers]]) and the rows ([[bdSteps]]) doesn't need to know which one it's showing:

| Field | One year (`one`) | Twelve years (`twelve`) |
|---|---|---|
| `sheetTitle` | 15 Prayers of Saint Bridget | 7 Prayers of Saint Bridget |
| `introTitle`, `intro` | Saint Bridget and the 5,475 blows: her question and Our Lord's answer | the line about the seven times He shed His Blood, approved by Pope Clement XII |
| `opening` | none | "O Jesus, now I wish to pray the Lord's Prayer seven times…" |
| `rubric` | "Our Father - Hail Mary" | "Pray 1 Our Father, 1 Hail Mary, then:" (no longer shown: the icons say it) |
| `prayers` | 15, each `{title, text}` | 7, each `{title, text}` |
| `closing` | the Conclusion, "O Sweet Jesus! Pierce my heart…" | none |
| `promises` | 21 | 5, with the note about dying before the twelve years are done |

`ourFather` and `hailMary` are shared by both, and appear in every prayer's icon row.

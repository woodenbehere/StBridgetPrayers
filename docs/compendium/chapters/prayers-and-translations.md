---
title: The prayers and their Latin
summary: How both devotions are kept as data, the names given to each prayer, and which of the Latin is traditional and which was written for the app.
shots: 390-light-6-latin
---
The words of both devotions are in [[src/js/data/0010-prayers-english.js]], taken word for word from theworkofgod.org (the links are in [[SOURCE_URL]]). They're kept exactly as chosen, including the spellings "Nineth" and "Twelveth" in the headings. Nothing else in the app contains prayer text, so changing a word means changing one string.

## The same shape for both

[[PRAYERS]] holds both devotions, `one` and `twelve`, in the same shape: a title, the introduction (Saint Bridget's question and Our Lord's answer), an optional opening prayer, the list of prayers, an optional closing prayer, and the promises. Because the shape is the same, the code that draws the sheet never asks which devotion it's drawing; it just reads whatever is there.

| | One year | Twelve years |
|---|---|---|
| Opening | none | "O Jesus, now I wish to pray the Lord's Prayer seven times…" |
| Prayers | 15 | 7 |
| Closing | the Conclusion | none |
| Promises | 21 | 5 |

## The names of the prayers

Each heading has a short name added for the app, after a dash, so the icon rows and the next-prayer box can say which prayer is which:

| One year | | Twelve years |
|---|---|---|
| 1 The Last Supper | 9 "My God, My God..." | 1 The Circumcision |
| 2 Furious Lions | 10 Head to Foot | 2 The Suffering on the Mount of Olives |
| 3 The Nailing to the Cross | 11 Hidden in His Wounds | 3 The Flogging |
| 4 "Father, Forgive Them" | 12 Mirror of Truth | 4 The Crowning of Thorns |
| 5 The Good Thief | 13 "It Is Consummated" | 5 The Carrying of the Cross |
| 6 His Mother at the Cross | 14 "Into Thy Hands" | 6 The Crucifixion |
| 7 "I Thirst" | 15 The True Vine | 7 The Piercing of Jesus' Side |
| 8 The Vinegar and Gall | | |

[[bdLabel]] uses the part before the dash ("Ninth Prayer") in the icon rows, and the whole heading where there's room. Each also has a picture, listed in [[BD_MOTIF]]: the chalice for the Last Supper, the shield for Furious Lions, the nails, and so on ([[the-prayers-sheet]]).

## Latin

[[PRAYERS_LA]] mirrors the English field for field. The sheet's **English | Latin** switch chooses one or the other, and [[T]] does the same for every label and button ("Today's Prayers" / "Orationes hodiernae").

!shot 390-light-6-latin | The same prayers in Latin

Not all the Latin has the same standing:
- **Traditional**: the Pater Noster and the Ave Maria, and Our Lord's words quoted from the Gospels, taken from the Vulgate ("Sitio", "Consummatum est", "Pater, in manus tuas commendo spiritum meum").
- **Written for the app**: everything else, translated from the English by Claude. It has not been checked by a Latinist, and should be before it is relied on. Any new Latin added later should be flagged the same way.

## Size

**a** and **A** in the sheet's header step the text through seven sizes, 80 % to 160 % ([[applySize]]). One number on the sheet, `--ps`, scales every size in the prayers' stylesheet, so headings and prayers grow together.

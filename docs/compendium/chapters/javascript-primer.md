---
title: A JavaScript primer for this app
summary: The handful of JavaScript ideas the app leans on, each shown with a line of its own code.
---
You don't need to know JavaScript well to follow this book, but a few patterns come up on almost every page.

## Short functions

```js
const nf = n => n.toLocaleString();
```

`n => …` is an **arrow function**: it takes `n` and returns what's after the arrow. `nf(5475)` gives `"5,475"`, with the separator your phone uses. `$('crown')`, which finds the element with `id="crown"` in the page, is used hundreds of times.

## Building HTML from strings

Most of the screen is drawn by building a string of HTML and putting it into the page:

```js
el.innerHTML = `<div class="stat"><span class="label">Days prayed</span><b>${nf(cnt)} …`;
```

Strings in backticks are **template literals**: `${…}` inside them is replaced by the value of what's between the braces. Anything typed by you (an intention, a reflection) goes through [[esc]] first, which turns `<` into `&lt;` and so on, so a stray `<` in your intention can never break the page.

## Pictures from strings too

The crown of thorns, the icons of the prayers, the medals and the Shroud are all **SVG**: shapes described in text, like `<circle r="9"/>` or `<path d="M0,-14 C6,-5 …"/>`. Building them as strings means a loop can place 30 beads round a circle, or 5,475 marks on a body. See [[wreathPaths]].

## Saving

```js
localStorage.setItem(LS_KEY, JSON.stringify(state));
```

`localStorage` is a small store the browser keeps for each website, on this phone only. It holds text, so the app turns its data into text with `JSON.stringify` to save it, and back with `JSON.parse` to load it. Saving and loading are wrapped in `try { … } catch (e) {}` because a phone in private browsing, or one that's full, can refuse; the app keeps working either way.

## Answering taps

```js
$('prayBtn').onclick = openPrayers;
$('prayBody').addEventListener('click', e => { const b = e.target.closest('.bd-btn'); … });
```

The first sets what one button does. The second listens once on a whole area and uses `closest()` to find which icon was tapped. That's handy when the icons inside are redrawn often, because the listener never has to be added again.

## Choices in one line

```js
const st = p ? 'done' : i === t ? 'today' : i < t ? 'missed' : 'future';
```

`a ? b : c` means "if a then b, else c". Chained, it reads top to bottom like a list of cases: this is how each bead on the crown decides what it is.

## Days as numbers

A day of a devotion is a number: day 0 is the day it was begun, day 364 its last (or 4,379 for twelve years). A prayed day is stored as `prayed[47] = "2026-…T20:12…"`, the number pointing to the moment it was marked. The chapter [[days-and-dates|Days and dates]] has more.

/* Gentle note about missed days */
/* ---------- missed-days note ---------- */
function drawNote() {
  const c = current(),
    el = $('skipNote');
  el.hidden = true;
  if (!c || count(c) >= total(c)) return;
  const t = todayIdx(c),
    miss = missedList(c),
    tot = total(c);
  if (t >= tot) {
    el.textContent = `Your ${c.kind === 'one' ? 'year' : 'twelve years'} on the calendar has ended with ${miss.length} ${miss.length === 1 ? 'day' : 'days'} still to make up. There is no hurry. Tap any dashed bead to mark it made up as you pray it.`;
    el.hidden = false;
    return;
  }
  if (!miss.length) return;
  const lastMiss = miss[miss.length - 1];
  const lead =
    lastMiss === t - 1 && !c.prayed[t]
      ? 'Yesterday wasn’t marked.'
      : `${miss.length} ${miss.length === 1 ? 'day hasn’t' : 'days haven’t'} been marked yet.`;
  el.textContent =
    `${lead} That’s all right. Simply continue today, and when you make up a missed day, tap its dashed bead to mark it made up.` +
    (c.kind === 'twelve' ? ' (Missed days may be made up at the earliest opportunity.)' : '');
  el.hidden = false;
}

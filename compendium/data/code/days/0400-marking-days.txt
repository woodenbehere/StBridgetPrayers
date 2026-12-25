/* Tapping a day: mark, make up, unmark */
/* ---------- marking days ---------- */
let popupI = null;
function reflOf(c, i) {
  return c && c.reflections && c.reflections[i] && c.reflections[i].text ? c.reflections[i] : null;
}
function dayName(c, i) {
  return c.kind === 'twelve' ? `Day ${nf(i + 1)} · Year ${Math.floor(i / YEAR_DAYS) + 1}` : `Day ${i + 1}`;
}
function afterMark(c, i) {
  const tot = total(c);
  if (count(c) >= tot && !c.completedAt) c.completedAt = new Date().toISOString();
  save();
  render();
  const g = document.querySelector(`.bead[data-i="${i}"]`);
  if (g) g.classList.add('just');
  if (count(c) >= tot) {
    celebrate(c);
    return true;
  }
  if (c.kind === 'twelve') {
    const y = Math.floor(i / YEAR_DAYS);
    if (yearCount(c, y) === YEAR_DAYS) {
      toast(`Year ${y + 1} of 12 complete. Thanks be to God.`);
      petals();
      return true;
    }
  }
  return false;
}
// mark a missed day as made up, prayed now; returns whether afterMark celebrated
function makeUp(c, i) {
  c.prayed[i] = new Date().toISOString();
  c.madeUp = c.madeUp || {};
  c.madeUp[i] = true;
  return afterMark(c, i);
}
function markToday(c) {
  const t = todayIdx(c);
  if (t < 0 || t >= total(c) || c.prayed[t]) return;
  c.prayed[t] = new Date().toISOString();
  // when today's prayers were begun (the first icon tapped), for Morning Offering
  const b = bdBegun(c);
  if (b) (c.begun = c.begun || {})[t] = b;
  const L = locate(c, t);
  view.y = L.y;
  view.m = L.m;
  if (!afterMark(c, t)) toast(`${dayName(c, t)} prayed. God bless you.`);
}
function onBead(i) {
  const c = current();
  if (!c) {
    openNew();
    return;
  }
  const t = todayIdx(c);
  popupI = i;
  if (c.prayed[i]) {
    $('dayTitle').textContent = `${dayName(c, i)} prayed`;
    const when = c.prayed[i],
      made = c.madeUp && c.madeUp[i];
    $('dayWhen').textContent = made
      ? `For ${fmtDate(dateOf(c, i))}. Made up ${fmtDate(when)} at ${fmtTime(when)}.`
      : `${fmtDate(when)} at ${fmtTime(when)}`;
    $('dayUnmark').textContent = 'Unmark day';
    $('reflDel').textContent = 'Delete';
    drawDayRefl();
    show('dayOverlay');
    return;
  }
  if (i === t) {
    markToday(c);
    return;
  }
  if (i < t) {
    $('missTitle').textContent = dayName(c, i);
    $('missWhen').textContent = fmtDate(dateOf(c, i));
    show('missOverlay');
    return;
  }
  toast(`${dayName(c, i)} (${fmtShort(dateOf(c, i))}) is still ahead.`);
}
$('crown').addEventListener('click', e => {
  const g = e.target.closest('.bead');
  if (g) onBead(+g.dataset.i);
  else if (!current()) openNew();
});
$('crown').addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.bead')) {
    e.preventDefault();
    onBead(+e.target.closest('.bead').dataset.i);
  }
});
$('missNo').onclick = () => hide('missOverlay');
$('missYes').onclick = () => {
  const c = current();
  if (!c) return;
  hide('missOverlay');
  if (!makeUp(c, popupI)) toast(`${dayName(c, popupI)} marked as made up`);
};
$('dayKeep').onclick = () => hide('dayOverlay');
$('dayUnmark').onclick = () => {
  const b = $('dayUnmark');
  if (b.textContent === 'Unmark day') {
    b.textContent = 'Tap again to unmark';
    return;
  }
  const c = current();
  if (c && popupI !== null) {
    delete c.prayed[popupI];
    if (c.madeUp) delete c.madeUp[popupI];
    if (c.begun) delete c.begun[popupI];
    c.completedAt = null;
    save();
    render();
    toast(`${dayName(c, popupI)} unmarked`);
  }
  hide('dayOverlay');
};

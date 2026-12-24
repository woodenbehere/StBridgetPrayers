/* Finished prayers turn crimson (and swipe cancel) */
$('prayBody').addEventListener('touchcancel', () => {
  if (swipe) {
    swipe.box.style.transform = '';
    swipe.box.style.opacity = '';
    swipe = null;
  }
});

/* Today's progress through the prayers: opening a prayer turns every prayer before it crimson.
   Kept per devotion for today only, so it starts fresh each new day. */
const PROG_KEY = LS_KEY + '-progress';
function todayKey() {
  const d = new Date();
  return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
}
function getProgress() {
  try {
    const p = JSON.parse(localStorage.getItem(PROG_KEY) || '{}');
    return p.day === todayKey() ? p : { day: todayKey() };
  } catch (e) {
    return { day: todayKey() };
  }
}
function reachedStep() {
  const p = getProgress(),
    c = current();
  return p[kind] && (!c || p[kind].cid === c.id) ? p[kind].step : -1;
}
function setReached(st) {
  const p = getProgress(),
    c = current();
  if (st <= reachedStep()) return;
  p[kind] = { step: st, cid: c ? c.id : null };
  try {
    localStorage.setItem(PROG_KEY, JSON.stringify(p));
  } catch (e) {}
}
function applyProgress() {
  const c = current(),
    t = c ? todayIdx(c) : -1,
    allDone = !!(c && c.prayed[t]),
    r = reachedStep();
  $('prayBody')
    .querySelectorAll('details.psec[data-step]')
    .forEach(d => d.classList.toggle('done', allDone || +d.dataset.step < r || rowFull(+d.dataset.step)));
}
$('prayBody').addEventListener('click', e => {
  const sm = e.target.closest('summary');
  if (!sm) return;
  const d = sm.parentElement;
  if (!d.classList.contains('psec') || d.dataset.step == null || d.open) return; // only when a prayer is being opened
  setReached(+d.dataset.step);
  applyProgress();
});
$('prayBody').addEventListener('click', e => {
  const c = current();
  if (e.target.id === 'sheetMark' && c) {
    markToday(c);
    redrawKeepingPlace();
  } else if (e.target.id === 'sheetMakeUp' && c) {
    const i = +e.target.dataset.i;
    c.prayed[i] = new Date().toISOString();
    c.madeUp = c.madeUp || {};
    c.madeUp[i] = true;
    if (!afterMark(c, i)) toast(`${dayName(c, i)} marked as made up`);
    redrawKeepingPlace();
  } else if (e.target.id === 'sheetBegin') {
    hide('prayOverlay');
    openNew();
  }
});

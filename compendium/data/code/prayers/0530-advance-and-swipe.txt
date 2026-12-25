/* Moving through the prayers: taps, swipes, finishing */
// change one row's count, redraw, and when a row is finished move on to the next prayer
function setRow(st, n) {
  const cnt = bdCounts(),
    before = cnt[st] || 0,
    len = rowLen(st);
  n = Math.max(0, Math.min(len, n));
  if (n === before) return;
  cnt[st] = n;
  const bk = kind + ':' + (current() ? current().id : 'x');
  bdState.t = bdState.t || {};
  if (n > before && !bdState.t[bk]) bdState.t[bk] = new Date().toISOString();
  bdSave();
  const sh = $('prayOverlay').querySelector('.sheet'),
    y = sh.scrollTop,
    open = [...$('prayBody').querySelectorAll('details')].map(d => d.open);
  drawPrayers();
  [...$('prayBody').querySelectorAll('details')].forEach((d, i) => {
    if (i < open.length) d.open = open[i];
  });
  sh.scrollTop = y;
  const row = $('prayBody').querySelector(`.bd-row[data-step="${st}"]`);
  if (n > before && row && row.children[n - 1]) row.children[n - 1].classList.add('pop');
  try {
    navigator.vibrate && navigator.vibrate(8);
  } catch (e) {}
  if (n === len && before < len) {
    const cur = $('prayBody').querySelector(`details[data-step="${st}"]`),
      nxt = $('prayBody').querySelector(`details[data-step="${st + 1}"]`);
    if (row)
      [...row.children].forEach((b, j) => {
        b.classList.add('pop');
        b.querySelector('svg').style.animationDelay = j * 60 + 'ms';
      });
    if (curStep() < 0) {
      allPrayed();
      return;
    }
    setTimeout(() => {
      if (cur) cur.open = false;
      if (nxt) {
        nxt.open = true;
        sh.scrollTop +=
          nxt.getBoundingClientRect().top -
          sh.getBoundingClientRect().top -
          sh.querySelector('.sheet-head').offsetHeight -
          4;
      }
    }, 450);
  }
}
function allPrayed() {
  const c = current();
  if (c) {
    const t = todayIdx(c);
    if (t >= 0 && t < total(c) && !c.prayed[t]) {
      markToday(c);
      redrawKeepingPlace();
      return;
    }
    // after the calendar has ended, a whole day's prayers make up the earliest missed day
    const m = t >= total(c) ? missedList(c) : [];
    if (m.length) {
      if (!makeUp(c, m[0])) toast(`${dayName(c, m[0])} marked as made up`);
      redrawKeepingPlace();
      return;
    }
  }
  toast(T('All the prayers are prayed. Thanks be to God.', 'Omnes orationes dictae sunt. Deo gratias.'));
}
function stepBead(dir) {
  const steps = bdSteps(),
    cnt = bdCounts();
  let st = curStep();
  if (st < 0) {
    if (dir > 0) return;
    st = steps.length - 1;
  }
  let n = cnt[st] || 0;
  if (dir < 0 && n === 0) {
    if (st === 0) return;
    st--;
    n = cnt[st] || 0; // back across into the previous prayer
    const d = $('prayBody').querySelector(`details[data-step="${st}"]`),
      c2 = $('prayBody').querySelector(`details[data-step="${st + 1}"]`);
    if (d) d.open = true;
    if (c2) c2.open = false;
    setRow(st, n + dir);
    alignTo($('prayBody').querySelector(`details[data-step="${st}"]`));
    return;
  }
  setRow(st, n + dir);
}
$('prayBody').addEventListener('click', e => {
  const nav = e.target.closest('[data-nav]');
  if (nav) {
    stepBead(+nav.dataset.nav);
    return;
  }
  const b = e.target.closest('.bd-btn');
  if (!b) return;
  e.preventDefault();
  const row = b.closest('.bd-row'),
    st = +row.dataset.step,
    c = bdCounts()[st] || 0,
    i = +b.dataset.i;
  setRow(st, i === c - 1 ? c - 1 : Math.min(rowLen(st), c + 1)); // tap the newest lit icon to take it back; any other icon adds the next one
});
let swipe = null;
$('prayBody').addEventListener(
  'touchstart',
  e => {
    const box = e.target.closest('.next-prayer');
    if (!box || e.touches.length !== 1 || e.target.closest('button')) return;
    swipe = { box, x: e.touches[0].clientX, y: e.touches[0].clientY, dx: 0, horiz: null };
  },
  { passive: true }
);
$('prayBody').addEventListener(
  'touchmove',
  e => {
    if (!swipe) return;
    const t = e.touches[0],
      dx = t.clientX - swipe.x,
      dy = t.clientY - swipe.y;
    if (swipe.horiz === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) swipe.horiz = Math.abs(dx) > Math.abs(dy);
    if (swipe.horiz) {
      swipe.dx = dx;
      swipe.box.style.transition = 'none';
      swipe.box.style.transform = `translateX(${dx * 0.5}px)`;
      swipe.box.style.opacity = String(1 - Math.min(0.5, Math.abs(dx) / 400));
    }
  },
  { passive: true }
);
function endSwipe() {
  if (!swipe) return;
  const { box, dx, horiz } = swipe;
  swipe = null;
  box.style.transition = 'transform .2s,opacity .2s';
  box.style.transform = '';
  box.style.opacity = '';
  if (horiz && Math.abs(dx) >= 50) stepBead(dx < 0 ? 1 : -1);
}
$('prayBody').addEventListener('touchend', endSwipe);
function padStep(dir) {
  // controller: same as a swipe; at the end, the mark-today button
  if (padReveal()) return; // first press opens the prayer you're on, so you can see it before counting it
  if (dir > 0 && curStep() < 0) {
    const f = $('prayBody').querySelector('#sheetMark');
    if (f && !f.disabled) f.click();
    return;
  }
  stepBead(dir);
}

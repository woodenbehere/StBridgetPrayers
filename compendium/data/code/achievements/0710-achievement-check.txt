/* Working out which achievements are earned */
function achStats() {
  const S = {
    started: state.commitments.length,
    days: 0,
    of: 0,
    longest: 0,
    madeUp: 0,
    refl: 0,
    journal: journal().length,
    bestOne: 0,
    perfect: 0,
    oneDone: 0,
    twelveYears: 0,
    fullMonths: 0,
    goodFriday: 0,
    holyWeek: 0,
    bridget: 0,
    fridays: 0,
    morning: 0,
    night: 0,
    latin: state.flags && state.flags.latin ? 1 : 0,
    shroud: state.flags && state.flags.shroud ? 1 : 0,
  };
  const fridays = new Set();
  for (const c of state.commitments) {
    const per = KINDS[c.kind].perDay,
      idx = Object.keys(c.prayed || {})
        .map(Number)
        .sort((a, b) => a - b),
      n = idx.length;
    S.days += n;
    S.of += n * per;
    S.madeUp += Object.keys(c.madeUp || {}).length;
    S.refl += Object.values(c.reflections || {}).filter(r => r && r.text).length;
    // days in a row, each prayed on its own day: a made-up day fills the gap on the crown but breaks the run
    const made = c.madeUp || {};
    let run = 0,
      prev = -2;
    for (const i of idx) {
      if (made[i]) {
        run = 0;
        prev = -2;
        continue;
      }
      run = i === prev + 1 ? run + 1 : 1;
      prev = i;
      if (run > S.longest) S.longest = run;
    }
    if (c.kind === 'one') {
      S.bestOne = Math.max(S.bestOne, n * 15);
      if (n >= total(c)) {
        S.oneDone++;
        if (!Object.keys(c.madeUp || {}).length) S.perfect = 1;
      }
    } else {
      let y = 0;
      for (let k = 0; k < 12; k++) if (yearCount(c, k) >= YEAR_DAYS) y++;
      S.twelveYears = Math.max(S.twelveYears, y);
    }
    const years = Math.ceil(total(c) / YEAR_DAYS);
    for (let y = 0; y < years; y++) {
      const ms = monthsOf(c, y);
      for (const r of ms) {
        if (r.to <= r.from) continue;
        let all = true;
        for (let i = r.from; i < r.to; i++)
          if (!c.prayed[i]) {
            all = false;
            break;
          }
        if (all) S.fullMonths++;
      }
    }
    const set = new Set(idx);
    for (const i of idx) {
      const d = dateOf(c, i),
        iso = c.prayed[i],
        at = new Date(iso),
        same = !isNaN(at) && midnight(at).getTime() === midnight(d).getTime(),
        // Morning Offering goes by when the day's prayers were begun (the first icon tapped), when that's known
        b = c.begun && c.begun[i] ? new Date(c.begun[i]) : at,
        bSame = !isNaN(b) && midnight(b).getTime() === midnight(d).getTime();
      if (d.getDay() === 5) fridays.add(d.toDateString());
      if (d.getMonth() === 6 && d.getDate() === 23) S.bridget = 1;
      const gf = easterOf(d.getFullYear());
      gf.setDate(gf.getDate() - 2);
      if (midnight(gf).getTime() === midnight(d).getTime()) S.goodFriday = 1;
      if (bSame && b.getHours() < 7) S.morning = 1;
      if (same && at.getHours() >= 21) S.night = 1;
    }
    // Holy Week: Palm Sunday through Holy Saturday, all prayed in this devotion
    const y0 = dateOf(c, 0).getFullYear(),
      y1 = dateOf(c, total(c) - 1).getFullYear();
    for (let y = y0; y <= y1 && !S.holyWeek; y++) {
      const e = easterOf(y);
      let ok = true;
      for (let k = -7; k <= -1; k++) {
        const d = new Date(e.getFullYear(), e.getMonth(), e.getDate() + k, 12),
          i = idxOfDate(c, d);
        if (i < 0 || i >= total(c) || !set.has(i)) {
          ok = false;
          break;
        }
      }
      if (ok) S.holyWeek = 1;
    }
  }
  S.fridays = fridays.size;
  return S;
}
let achPending = [],
  achFirstRun = false;
function checkAch(S) {
  if (!state.ach) state.ach = {};
  S = S || achStats();
  const now = new Date().toISOString(),
    fresh = [];
  for (const a of ACHIEVEMENTS)
    if (!state.ach[a.id] && a.v(S) >= a.goal) {
      state.ach[a.id] = now;
      fresh.push(a);
    }
  if (!fresh.length) return;
  const first = !state.achInit;
  state.achInit = true;
  save();
  achPending.push(...fresh);
  if (first) achFirstRun = true;
  flushAch();
}
function flagAch(f) {
  state.flags = state.flags || {};
  if (state.flags[f]) return;
  state.flags[f] = true;
  save();
  // these two are earned the moment the Shroud or the Latin opens: hold the pop-up until that sheet is closed
  achHeld = f === 'shroud' ? 'shroudOverlay' : 'prayOverlay';
  const S = achStats();
  checkAch(S);
  drawAchCard(S);
}
let achHeld = null;
function flushAch() {
  if (!achPending.length || !$('lockScreen').hidden) return;
  if (achHeld && !$(achHeld).hidden) return;
  achHeld = null;
  const list = achPending.splice(0);
  $('achNewTitle').textContent = achFirstRun
    ? `You’ve already earned ${list.length === 1 ? 'an achievement' : list.length + ' achievements'}`
    : list.length === 1
      ? 'Achievement earned'
      : `${list.length} achievements earned`;
  achFirstRun = false;
  $('achNewList').innerHTML = list
    .map(
      a =>
        `<div>${medalSvg(a, true, true)}<p style="margin:0"><b>${esc(a.name)}</b><span>${esc(a.desc)}</span></p></div>`
    )
    .join('');
  show('achNewOverlay');
  petals();
}
$('achNewDone').onclick = () => hide('achNewOverlay');
$('achNewAll').onclick = () => {
  hide('achNewOverlay');
  openAch();
};

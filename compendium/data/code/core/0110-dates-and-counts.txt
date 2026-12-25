/* Day numbers, dates, counts, streak and projected finish */
const DAY = 86400000;
function midnight(d) {
  const x = new Date(d);
  return new Date(x.getFullYear(), x.getMonth(), x.getDate());
}
function base(c) {
  return midnight(c.start);
}
function dateOf(c, i) {
  const b = base(c);
  return new Date(b.getFullYear(), b.getMonth(), b.getDate() + i, 12);
}
function idxOfDate(c, d) {
  return Math.round((midnight(d) - base(c)) / DAY);
}
function todayIdx(c) {
  return idxOfDate(c, new Date());
}
function total(c) {
  return KINDS[c.kind].years * YEAR_DAYS;
}
function count(c) {
  return Object.keys(c.prayed || {}).length;
}
function yearCount(c, y) {
  let n = 0;
  for (const k in c.prayed) {
    const i = +k;
    if (i >= y * YEAR_DAYS && i < (y + 1) * YEAR_DAYS) n++;
  }
  return n;
}
function prayedToday(c) {
  const t = midnight(new Date()).getTime();
  return Object.values(c.prayed).some(iso => midnight(iso).getTime() === t);
}
function missedList(c) {
  const t = Math.min(todayIdx(c), total(c));
  const out = [];
  for (let i = 0; i < t; i++) if (!c.prayed[i]) out.push(i);
  return out;
}
// days in a row, each prayed on its own day (a made-up day fills the crown but doesn't keep a streak going)
function streak(c) {
  const t = Math.min(todayIdx(c), total(c) - 1),
    made = c.madeUp || {},
    ok = i => c.prayed[i] && !made[i];
  let i = ok(t) ? t : t - 1,
    s = 0;
  while (i >= 0 && ok(i)) {
    s++;
    i--;
  }
  return s;
}
function projected(c) {
  const rem = total(c) - count(c);
  if (rem <= 0) return null;
  const d = midnight(new Date());
  d.setDate(d.getDate() + (prayedToday(c) ? rem : rem - 1));
  return d;
}
const fmtDate = d =>
  new Date(d).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
const fmtShort = d => new Date(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
const fmtShortY = d => new Date(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
const fmtTime = d => new Date(d).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
function addMonthsClamp(d, m) {
  const y = d.getFullYear(),
    mo = d.getMonth() + m,
    day = d.getDate();
  const last = new Date(y, mo + 1, 0).getDate();
  return new Date(y, mo, Math.min(day, last), 12);
}
// Months of commitment year y: [{from,to(exclusive)}], index ranges; 12 per year
function monthsOf(c, y) {
  const ys = dateOf(c, y * YEAR_DAYS),
    lo = y * YEAR_DAYS,
    hi = (y + 1) * YEAR_DAYS,
    out = [];
  for (let m = 0; m < 12; m++) {
    let a = lo + idxOfDate(c, addMonthsClamp(ys, m)) - idxOfDate(c, ys),
      b = m === 11 ? hi : lo + idxOfDate(c, addMonthsClamp(ys, m + 1)) - idxOfDate(c, ys);
    a = Math.min(Math.max(a, lo), hi);
    b = Math.min(Math.max(b, lo), hi);
    out.push({ from: a, to: b });
  }
  return out;
}
function locate(c, i) {
  i = Math.max(0, Math.min(i, total(c) - 1));
  const y = Math.floor(i / YEAR_DAYS);
  const ms = monthsOf(c, y);
  const m = Math.max(
    0,
    ms.findIndex(r => i >= r.from && i < r.to)
  );
  return { y, m };
}

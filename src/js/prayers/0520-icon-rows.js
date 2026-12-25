/* Icon rows and the next-prayer box */
// the rows of today's prayers, in order: [opening], each prayer (Our Father, Hail Mary, the prayer), [closing]
function bdSteps() {
  const D = PRAYERS[kind],
    out = [];
  if (D.opening) out.push({ seq: ['op'] });
  D.prayers.forEach((_, k) => out.push({ seq: ['of', 'hm', 'p' + k], k }));
  if (D.closing) out.push({ seq: ['cl'] });
  return out;
}
const BEAD_KEY = LS_KEY + '-beads';
let bdState = { day: '', c: {} };
try {
  bdState = JSON.parse(localStorage.getItem(BEAD_KEY) || 'null') || bdState;
} catch (e) {}
function bdCounts() {
  const d = todayKey();
  if (bdState.day !== d) bdState = { day: d, c: {} };
  const c = current(),
    k = kind + ':' + (c ? c.id : 'x');
  return bdState.c[k] || (bdState.c[k] = {});
}
// when the first icon of today was tapped, for this devotion (kept with today's taps)
function bdBegun(c) {
  const t = bdState.t;
  return bdState.day === todayKey() && t ? t[kind + ':' + c.id] || null : null;
}
function bdSave() {
  try {
    localStorage.setItem(BEAD_KEY, JSON.stringify(bdState));
  } catch (e) {}
}
function rowLen(st) {
  const s = bdSteps()[st];
  return s ? s.seq.length : 0;
}
function rowFull(st) {
  return (bdCounts()[st] || 0) >= rowLen(st) && rowLen(st) > 0;
}
function curStep() {
  const n = bdSteps().length;
  for (let i = 0; i < n; i++) if (!rowFull(i)) return i;
  return -1;
}
function bdIcon(code) {
  if (code === 'op') return BD_ICON.heart;
  if (code === 'cl') return BD_ICON.heartFlame;
  if (code[0] === 'p') return BD_ICON[BD_MOTIF[kind][+code.slice(1)]];
  return BD_ICON[code];
}
function bdLabel(code, full) {
  const D = (lang === 'la' ? PRAYERS_LA : PRAYERS)[kind];
  if (code === 'of') return T('Our Father', 'Pater Noster');
  if (code === 'hm') return T('Hail Mary', 'Ave Maria');
  if (code === 'op') return D.openingTitle;
  if (code === 'cl') return D.closingTitle;
  const t = D.prayers[+code.slice(1)].title;
  return full ? t : t.split(' - ')[0].split(' – ')[0];
}
function bdRow(st) {
  const seq = bdSteps()[st].seq,
    c = bdCounts()[st] || 0,
    full = c >= seq.length,
    cs = curStep();
  return (
    `<div class="bd-row" data-step="${st}" role="group" aria-label="${T('Prayers said', 'Orationes dictae')}: ${c} / ${seq.length}">` +
    seq
      .map((code, i) => {
        const cls = i < c ? (full ? 'on gold' : 'on') : st === cs && i === c ? 'next' : '';
        return `<button type="button" class="bd-btn ${cls}" data-i="${i}" aria-label="${esc(bdLabel(code))}${i < c ? T(', prayed', ', dicta') : ''}"><svg viewBox="-26 -26 52 52" aria-hidden="true">${bdIcon(code)}</svg></button>`;
      })
      .join('') +
    `</div>`
  );
}
function nextBox(st) {
  const P = lang === 'la' ? PRAYERS_LA : PRAYERS,
    D = P[kind],
    seq = bdSteps()[st].seq,
    i = bdCounts()[st] || 0,
    code = seq[i];
  let body;
  if (code === 'of') body = `<p>${esc(P.ourFather)}</p>`;
  else if (code === 'hm') body = `<p>${esc(P.hailMary)}</p>`;
  else if (code === 'op') body = para(D.opening);
  else if (code === 'cl') body = para(D.closing);
  else body = para(D.prayers[+code.slice(1)].text);
  const first = st === 0 && i === 0;
  return `<div class="next-prayer" aria-live="polite"><span class="np-label">${T('Next', 'Proxime')} · ${esc(bdLabel(code, true))}<span class="np-hint" aria-hidden="true">‹ ${T('swipe', 'trahe')} ›</span></span>${body}
    <div class="np-nav"><button type="button" data-nav="-1"${first ? ' disabled' : ''}>‹ ${T('Back', 'Retro')}</button><button type="button" data-nav="1">${T('Prayed', 'Dicta')} ›</button></div></div>`;
}

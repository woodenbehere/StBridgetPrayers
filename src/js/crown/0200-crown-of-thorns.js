/* The crown of thorns: one bead per day of the month */
/* ---------- view selection ---------- */
let view = { cid: null, y: 0, m: 0 };
function syncView() {
  const c = current();
  if (!c) {
    view = { cid: null, y: 0, m: 0 };
    return;
  }
  if (view.cid !== c.id) {
    const L = locate(c, todayIdx(c));
    view = { cid: c.id, y: L.y, m: L.m };
  }
}

/* ---------- crown of thorns ---------- */
const CX = 180,
  CY = 180,
  R = 148;
const STAR =
  '0.00,-7.50 1.88,-2.59 7.13,-2.32 3.04,0.99 4.41,6.07 0.00,3.20 -4.41,6.07 -3.04,0.99 -7.13,-2.32 -1.88,-2.59';
function wreathPaths() {
  let a = '',
    b = '',
    sp = '';
  const N = 360;
  for (let k = 0; k <= N; k++) {
    const t = (k / N) * 2 * Math.PI;
    const ra = R + 3.2 * Math.sin(t * 18),
      rb = R - 3.2 * Math.sin(t * 18 + 0.6);
    a += (k ? 'L' : 'M') + (CX + ra * Math.cos(t)).toFixed(1) + ',' + (CY + ra * Math.sin(t)).toFixed(1);
    b += (k ? 'L' : 'M') + (CX + rb * Math.cos(t)).toFixed(1) + ',' + (CY + rb * Math.sin(t)).toFixed(1);
  }
  for (let k = 0; k < 36; k++) {
    const t = ((k + 0.5) / 36) * 2 * Math.PI,
      out = k % 2 ? 1 : -1;
    const r0 = R + out * 4,
      r1 = R + out * 12;
    const p = (r, dt) => `${(CX + r * Math.cos(t + dt)).toFixed(1)},${(CY + r * Math.sin(t + dt)).toFixed(1)}`;
    sp += `<path class="spike" d="M${p(r0, -0.02)} L${p(r1, 0.012)} L${p(r0, 0.03)}Z"/>`;
  }
  return `<g aria-hidden="true"><path class="thorn-a" d="${a}"/><path class="thorn-b" d="${b}"/>${sp}</g>`;
}
const WREATH = wreathPaths();
function drawCrown() {
  const c = current(),
    svg = $('crown');
  const cross = `<g aria-hidden="true" transform="translate(${CX},${CY - 74})"><path class="cross-gold" d="M-3,-17h6v10h10v6h-10v20h-6v-20h-10v-6h10z"/></g>`;
  if (!c) {
    let s = WREATH + cross;
    for (let k = 0; k < 30; k++) {
      const a = ((-90 + k * 12) * Math.PI) / 180;
      s += `<circle cx="${(CX + R * Math.cos(a)).toFixed(1)}" cy="${(CY + R * Math.sin(a)).toFixed(1)}" r="8" fill="var(--bead)" stroke="var(--bead-edge)" stroke-width="1.2" opacity=".7"/>`;
    }
    s += `<text class="c-small" x="${CX}" y="${CY - 28}">${kind === 'one' ? '365 days' : '12 years'}</text><text class="c-big" x="${CX}" y="${CY + 14}">${kind === 'one' ? '1' : '12'}</text><text class="c-cap" x="${CX}" y="${CY + 42}">${kind === 'one' ? 'year of prayer' : 'years of prayer'}</text><text class="c-cap" x="${CX}" y="${CY + 64}" style="fill:var(--muted)">Tap to begin</text>`;
    svg.innerHTML = s;
    svg.setAttribute('aria-label', 'No devotion begun yet');
    return;
  }
  const t = todayIdx(c),
    ms = monthsOf(c, view.y),
    mo = ms[view.m],
    n = mo.to - mo.from;
  let done = 0;
  for (let i = mo.from; i < mo.to; i++) if (c.prayed[i]) done++;
  const tot = total(c),
    cnt = count(c);
  let s = WREATH + cross;
  const step = 360 / n,
    br = n > 29 ? 9 : 10;
  for (let k = 0; k < n; k++) {
    const i = mo.from + k,
      a = ((-90 + k * step) * Math.PI) / 180,
      x = CX + R * Math.cos(a),
      y = CY + R * Math.sin(a);
    const p = c.prayed[i],
      made = c.madeUp && c.madeUp[i],
      refl = reflOf(c, i);
    const st = p ? 'done' : i === t ? 'today' : i < t ? 'missed' : 'future';
    const cls = ['bead', st, p && i === t ? 'today' : '', made ? 'made' : ''].join(' ');
    const d = dateOf(c, i);
    const lbl =
      `Day ${i + 1}, ${fmtDate(d)}: ` +
      (p
        ? `prayed${made ? ', made up' : ''}${refl ? ', has a reflection' : ''}`
        : i === t
          ? 'today, tap to mark prayed'
          : i < t
            ? 'missed, tap to mark made up'
            : 'still ahead');
    s += `<g class="${cls}" data-i="${i}" transform="translate(${x.toFixed(1)},${y.toFixed(1)})" tabindex="0" role="button" aria-label="${lbl}"><circle class="hit" r="16"/><circle class="ring" r="${br + 5}"/><g class="gl"><circle class="b" r="${br}"/><path class="drop" d="M0,-4.6 C2.6,-1.2 3.2,.6 3.2,1.6 A3.2,3.2 0 0 1 -3.2,1.6 C-3.2,.6 -2.6,-1.2 0,-4.6Z"/></g>${refl ? `<polygon class="refl-star" transform="translate(${(Math.cos(a) * 15).toFixed(1)},${(Math.sin(a) * 15).toFixed(1)}) scale(.95)" points="${STAR}"/>` : ''}</g>`;
    const nx = CX + (R - 24) * Math.cos(a),
      ny = CY + (R - 24) * Math.sin(a);
    s += `<text class="dnum${i === t ? ' today' : ''}" x="${nx.toFixed(1)}" y="${ny.toFixed(1)}" aria-hidden="true">${d.getDate()}</text>`;
  }
  const first = dateOf(c, mo.from),
    last = dateOf(c, mo.to - 1);
  const yl = c.kind === 'twelve' ? `Year ${view.y + 1} · ` : '';
  s += `<text class="c-small" x="${CX}" y="${CY - 30}">${yl}Month ${view.m + 1} of 12</text>`;
  s += `<text class="c-big" x="${CX}" y="${CY + 12}">${done} / ${n}</text>`;
  s += `<text class="c-cap" x="${CX}" y="${CY + 38}">${fmtShort(first)} – ${fmtShort(last)}</text>`;
  const cap =
    cnt >= tot
      ? 'Deo gratias'
      : t >= tot
        ? 'Make up the days that remain'
        : c.prayed[t]
          ? 'Today is prayed. God bless you.'
          : t < mo.from || t >= mo.to
            ? 'Tap a month below for today'
            : 'Tap today’s bead when prayed';
  s += `<text class="c-cap" x="${CX}" y="${CY + 62}" style="fill:var(--muted);font-size:13.5px">${cap}</text>`;
  // every year of prayer is 365 days, so a year with a 29 February in it ends the day before its anniversary
  if (view.m === 11) {
    const y0 = dateOf(c, view.y * YEAR_DAYS),
      y1 = dateOf(c, (view.y + 1) * YEAR_DAYS);
    if (y1.getDate() !== y0.getDate() || y1.getMonth() !== y0.getMonth())
      s += `<text class="c-cap" x="${CX}" y="${CY + 82}" style="fill:var(--muted);font-size:12px">Leap year: ends a day early</text>`;
  }
  svg.innerHTML = s;
  svg.setAttribute('aria-label', `${yl}month ${view.m + 1} of 12: ${done} of ${n} days prayed`);
}

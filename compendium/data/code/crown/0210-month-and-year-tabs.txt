/* Month rings and year tabs under the crown */
function ringSvg(frac, cur) {
  const r = 14,
    C = 2 * Math.PI * r;
  return `<svg viewBox="0 0 36 36" aria-hidden="true"><circle class="mr-bg" cx="18" cy="18" r="${r}"/>${frac > 0 ? `<circle class="mr-fg" cx="18" cy="18" r="${r}" stroke-dasharray="${(C * frac).toFixed(2)} ${C.toFixed(2)}"/>` : ''}${cur ? `<circle class="mr-dot" cx="18" cy="18" r="3.2"/>` : ''}</svg>`;
}
function drawNav() {
  const c = current(),
    mEl = $('months'),
    yEl = $('years');
  if (!c) {
    mEl.innerHTML = '';
    yEl.hidden = true;
    return;
  }
  const t = todayIdx(c);
  if (c.kind === 'twelve') {
    yEl.hidden = false;
    const ty = Math.floor(Math.min(Math.max(t, 0), total(c) - 1) / YEAR_DAYS);
    yEl.innerHTML = Array.from({ length: 12 }, (_, y) => {
      const f = yearCount(c, y) / YEAR_DAYS;
      return `<button role="tab" data-y="${y}" class="${y === view.y ? 'sel' : ''} ${y === ty ? 'cur' : ''}" aria-selected="${y === view.y}" aria-label="Year ${y + 1}, ${Math.round(f * 100)}% prayed${y === ty ? ', current year' : ''}">Yr ${y + 1}<i><b style="width:${(f * 100).toFixed(1)}%"></b></i></button>`;
    }).join('');
  } else yEl.hidden = true;
  const ms = monthsOf(c, view.y);
  mEl.innerHTML = ms
    .map((r, m) => {
      let d = 0;
      for (let i = r.from; i < r.to; i++) if (c.prayed[i]) d++;
      const cur = t >= r.from && t < r.to;
      const lab = dateOf(c, r.from).toLocaleDateString(undefined, { month: 'short' });
      return `<button role="tab" data-m="${m}" class="${m === view.m ? 'sel' : ''} ${cur ? 'cur' : ''}" aria-selected="${m === view.m}" aria-label="Month ${m + 1}, starting ${fmtShort(dateOf(c, r.from))}: ${d} of ${r.to - r.from} prayed${cur ? ', this month' : ''}">${ringSvg(d / (r.to - r.from), cur)}${lab}</button>`;
    })
    .join('');
}
$('months').addEventListener('click', e => {
  const b = e.target.closest('[data-m]');
  if (!b) return;
  view.m = +b.dataset.m;
  drawCrown();
  drawNav();
});
$('years').addEventListener('click', e => {
  const b = e.target.closest('[data-y]');
  if (!b) return;
  view.y = +b.dataset.y;
  const c = current(),
    t = todayIdx(c);
  const L = locate(c, t);
  view.m = L.y === view.y ? L.m : 0;
  drawCrown();
  drawNav();
});

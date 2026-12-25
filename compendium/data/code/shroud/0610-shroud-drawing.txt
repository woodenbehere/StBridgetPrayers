/* The Shroud: drawing, regions, zoom */
function shFigure(front) {
  const ox = front ? SH_FRONT_X : SH_BACK_X,
    c = '#9c7a52';
  const torso = SH_TORSO.map(p => p.join(',')).join(' ');
  const line = (x1, y1, x2, y2, w) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  let g = `<ellipse cx="0" cy="40" rx="22" ry="28" fill="${c}"/><rect x="-9" y="62" width="18" height="24" fill="${c}"/><polygon points="${torso}" fill="${c}" stroke="${c}" stroke-width="10" stroke-linejoin="round"/>`;
  g +=
    line(-16, 282, -14, 420, 30) +
    line(-14, 420, -12, 538, 20) +
    line(16, 282, 14, 420, 30) +
    line(14, 420, 12, 538, 20);
  if (front)
    g +=
      line(-48, 98, -56, 196, 16) +
      line(-56, 196, -4, 262, 14) +
      line(48, 98, 56, 196, 16) +
      line(56, 196, 4, 268, 14) +
      `<ellipse cx="-6" cy="262" rx="13" ry="8" fill="${c}"/><ellipse cx="6" cy="268" rx="13" ry="8" fill="${c}"/>`;
  else g += line(-48, 98, -58, 240, 15) + line(48, 98, 58, 240, 15);
  g += `<ellipse cx="-11" cy="551" rx="8" ry="14" fill="${c}"/><ellipse cx="11" cy="551" rx="8" ry="14" fill="${c}"/>`;
  return `<g transform="translate(${ox},${SH_Y})" opacity=".32" filter="url(#shBlur)">${g}</g>`;
}
function shDotsPath(idxs, r) {
  let d = '';
  for (const i of idxs) {
    const p = SH_DOTS[i];
    d += `M${(p.x - r).toFixed(2)} ${p.y.toFixed(2)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  }
  return d;
}
let shZoom = 0,
  shSel = null;
const SH_ZOOMS = [1, 1.6, 2.4, 3.4];
function shLit(c) {
  if (!c) return { lit: 0, today: 0 };
  const cnt = count(c),
    tot = total(c),
    pt = prayedToday(c);
  if (c.kind === 'one') {
    const lit = Math.min(SHROUD_N, cnt * 15);
    return { lit, today: pt ? Math.min(15, lit) : 0 };
  }
  const lit = Math.round((cnt / tot) * SHROUD_N),
    prev = Math.round((Math.max(0, cnt - (pt ? 1 : 0)) / tot) * SHROUD_N);
  return { lit, today: lit - prev };
}
function drawShroud() {
  shBuild();
  const c = current(),
    k = c ? c.kind : kind,
    { lit, today } = shLit(c);
  const litSet = new Set(SH_ORDER.slice(0, lit)),
    todaySet = new Set(SH_ORDER.slice(lit - today, lit));
  const on = [],
    td = [],
    off = [];
  SH_DOTS.forEach((_, i) => {
    (todaySet.has(i) ? td : litSet.has(i) ? on : off).push(i);
  });
  $('shroudTitle').textContent = k === 'one' ? 'The 5,475 Wounds' : 'The 7 Bloodsheds';
  $('shroudSub').textContent =
    k === 'one'
      ? 'Each mark is one of the 5,475 blows. One lights for every Our Father and Hail Mary you pray.'
      : 'Each day of the seven prayers honors all seven bloodsheds. The marks fill together as your twelve years go on.';
  if (k === 'one') {
    $('shCount').textContent = nf(lit);
    $('shOf').textContent = `of ${nf(SHROUD_N)} wounds honored`;
  } else {
    const cnt = c ? count(c) : 0;
    $('shCount').textContent = nf(cnt * 7);
    $('shOf').textContent =
      `of ${nf(4380 * 7)} Our Fathers & Hail Marys · ${((lit / SHROUD_N) * 100).toFixed(1)}% of the Shroud`;
  }
  $('shBar').style.width = ((lit / SHROUD_N) * 100).toFixed(2) + '%';
  let s = `<defs><filter id="shBlur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter>
    <pattern id="shWeave" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6L6 0M-1 1L1 -1M5 7L7 5" stroke="#b39466" stroke-width=".5" opacity=".35"/></pattern>
    <linearGradient id="shLinen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#efe3ca"/><stop offset=".5" stop-color="#e6d6b6"/><stop offset="1" stop-color="#ecdfc4"/></linearGradient></defs>
    <rect x="0" y="0" width="420" height="600" fill="url(#shLinen)"/><rect x="0" y="0" width="420" height="600" fill="url(#shWeave)"/>
    <g opacity=".22" fill="#8a5a2c"><rect x="24" y="0" width="5" height="600"/><rect x="391" y="0" width="5" height="600"/><path d="M24 120l14 8-14 8zM396 300l-14 8 14 8zM24 470l14 8-14 8zM396 60l-14 8 14 8z"/></g>
    <line x1="210" y1="14" x2="210" y2="586" stroke="#b39466" stroke-width=".8" stroke-dasharray="3 5" opacity=".6"/>
    ${shFigure(true)}${shFigure(false)}
    <text x="${SH_FRONT_X}" y="594" text-anchor="middle" font-family="Jost,sans-serif" font-size="10" letter-spacing="1.5" fill="#7a5f38">FRONT</text>
    <text x="${SH_BACK_X}" y="594" text-anchor="middle" font-family="Jost,sans-serif" font-size="10" letter-spacing="1.5" fill="#7a5f38">BACK</text>
    <path d="${shDotsPath(off, 1.05)}" fill="rgba(110,80,50,.42)"/>
    <path d="${shDotsPath(on, 1.3)}" fill="#b3202f"/>
    <path class="dots-today" d="${shDotsPath(td, 1.5)}" fill="#e0a92e"/>`;
  if (shSel !== null) {
    const R = SHROUD_REGIONS[k][shSel],
      sel = [];
    SH_DOTS.forEach((p, i) => {
      if (R.parts.includes(p.part)) sel.push(i);
    });
    s += `<path d="${shDotsPath(sel, 1.9)}" fill="none" stroke="#1f4f8f" stroke-width=".4" opacity=".55"/>`;
  }
  $('shroudSvg').innerHTML = s;
  $('shroudSvg').setAttribute('aria-label', `The Shroud, front and back: ${nf(lit)} of ${nf(SHROUD_N)} marks lit`);
  drawShInfo();
}
function drawShInfo() {
  const c = current(),
    k = c ? c.kind : kind,
    el = $('shInfo');
  if (shSel === null) {
    el.innerHTML = `<p style="margin:0">${c ? 'Tap any part of the Shroud to see which prayer honors it.' : 'Begin your devotion to start honoring them. Tap any part of the Shroud to see which prayer honors it.'}</p>`;
    return;
  }
  const R = SHROUD_REGIONS[k][shSel],
    { lit } = shLit(c),
    litSet = new Set(SH_ORDER.slice(0, lit));
  let tot = 0,
    on = 0;
  SH_DOTS.forEach((p, i) => {
    if (R.parts.includes(p.part)) {
      tot++;
      if (litSet.has(i)) on++;
    }
  });
  const P = PRAYERS[k].prayers[R.prayer];
  el.innerHTML = `<h4>${esc(R.name)}</h4><p>${esc(R.text)}</p><p class="meta" style="margin-top:6px">${nf(on)} of ${nf(tot)} marks lit · Honored in the ${esc(P.title.split(' - ')[0])}</p><button class="btn" id="shRead">Read the ${esc(P.title.split(' - ')[0])}</button>`;
  $('shRead').onclick = () => {
    const pk = R.prayer;
    hide('shroudOverlay');
    drawPrayers();
    show('prayOverlay');
    const sh = $('prayOverlay').querySelector('.sheet');
    $('prayBody')
      .querySelectorAll('details.psec')
      .forEach(d => {
        if (d.dataset.p != null) d.open = d.dataset.p == String(pk);
      });
    const d = $('prayBody').querySelector(`details[data-p="${pk}"]`);
    sh.scrollTop = 0;
    if (d)
      setTimeout(() => {
        sh.scrollTop +=
          d.getBoundingClientRect().top -
          sh.getBoundingClientRect().top -
          sh.querySelector('.sheet-head').offsetHeight -
          4;
      }, 30);
  };
}
function applyShZoom() {
  const z = SH_ZOOMS[shZoom];
  $('shroudSvg').style.width = z * 100 + '%';
  $('shZoomOut').disabled = shZoom === 0;
  $('shZoomIn').disabled = shZoom === SH_ZOOMS.length - 1;
}
function shZoomTo(n, cx, cy) {
  const f = $('shFrame'),
    old = SH_ZOOMS[shZoom];
  shZoom = Math.max(0, Math.min(SH_ZOOMS.length - 1, n));
  const r = SH_ZOOMS[shZoom] / old;
  const px = cx != null ? cx : f.clientWidth / 2,
    py = cy != null ? cy : f.clientHeight / 2;
  const sx = (f.scrollLeft + px) * r - px,
    sy = (f.scrollTop + py) * r - py;
  applyShZoom();
  f.scrollLeft = sx;
  f.scrollTop = sy;
}
$('shZoomIn').onclick = () => shZoomTo(shZoom + 1);
$('shZoomOut').onclick = () => shZoomTo(shZoom - 1);
$('shroudSvg').addEventListener('click', e => {
  const svg = $('shroudSvg'),
    pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const m = svg.getScreenCTM();
  if (!m) return;
  const q = pt.matrixTransform(m.inverse());
  let best = null,
    bd = 14;
  for (const p of SH_DOTS) {
    const d = Math.hypot(p.x - q.x, p.y - q.y);
    if (d < bd) {
      bd = d;
      best = p;
    }
  }
  const k = current() ? current().kind : kind;
  if (!best) {
    shSel = null;
  } else {
    const r = SHROUD_REGIONS[k].findIndex(R => R.parts.includes(best.part));
    shSel = r === shSel ? null : r;
  }
  drawShroud();
});
$('shroudBtn').onclick = () => {
  shSel = null;
  shZoom = 0;
  drawShroud();
  applyShZoom();
  show('shroudOverlay');
  $('shroudOverlay').querySelector('.sheet').scrollTop = 0;
  $('shFrame').scrollTop = 0;
  flagAch('shroud'); // after the Shroud is open, so its achievement waits until it's closed
};
$('shroudClose').onclick = () => hide('shroudOverlay');

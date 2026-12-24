/* Today's Prayers sheet: building the sections */
/* ---------- prayers sheet ---------- */
function para(arr) {
  return (Array.isArray(arr) ? arr : [arr]).map(t => `<p>${esc(t)}</p>`).join('');
}
let lang = 'en';
try {
  lang = localStorage.getItem(LS_KEY + '-lang') === 'la' ? 'la' : 'en';
} catch (e) {}
const T = (en, la) => (lang === 'la' ? la : en);
function drawPrayers() {
  const c = current(),
    P = lang === 'la' ? PRAYERS_LA : PRAYERS,
    D = P[kind];
  $('prayTitle').textContent = T('Today’s Prayers', 'Orationes hodiernae');
  const lb = $('langBtn');
  lb.dataset.lang = lang;
  lb.setAttribute('aria-label', T('Show prayers in Latin', 'Show prayers in English'));
  $('prayBody').lang = lang === 'la' ? 'la' : 'en';
  const sec = (badge, title, body, open, cls, pk, st) =>
    `<details class="psec"${open ? ' open' : ''}${pk != null ? ` data-p="${pk}"` : ''}${st != null ? ` data-step="${st}"` : ''}><summary><span class="n${cls ? ' ' + cls : ''}">${badge}</span><span class="t">${title}</span></summary><div class="prayer">${body}</div></details>`;
  const sub = (title, text) =>
    `<details class="sub"><summary><span class="t">${title}</span></summary><div class="prayer"><p>${esc(text)}</p></div></details>`;
  let sub2 = '';
  if (c) {
    const t = todayIdx(c),
      tot = total(c);
    if (t < tot)
      sub2 =
        c.kind === 'twelve'
          ? T(
              `Day ${nf(t + 1)} of ${nf(tot)} · Year ${Math.floor(t / YEAR_DAYS) + 1} of 12`,
              `Dies ${nf(t + 1)} ex ${nf(tot)} · Annus ${Math.floor(t / YEAR_DAYS) + 1} ex XII`
            )
          : T(`Day ${t + 1} of 365`, `Dies ${t + 1} ex 365`);
  }
  let h = `<p class="meta pray-sub">${esc(D.sheetTitle)}${sub2 ? ' · ' + sub2 : ''}</p>`;
  if (c && c.intention)
    h += `<div class="pray-intent"><span class="label">${T('Praying for', 'Pro intentione')}</span><p>${esc(c.intention)}</p></div>`;
  h += sec('✝', esc(D.introTitle), para(D.intro), false, 'c');
  let step = 0;
  const cs = curStep();
  const rowBody = (st, staticHtml, rub) =>
    (rub ? `<p class="rub">${esc(rub)}</p>` : '') +
    bdRow(st) +
    (st === cs ? `<div class="next-slot">${nextBox(st)}</div>` : staticHtml);
  if (D.opening) h += sec('✝', esc(D.openingTitle), rowBody(step, para(D.opening)), false, 'c', null, step++);
  D.prayers.forEach((p, k) => {
    const stat = `${sub(T('Our Father', 'Pater Noster'), P.ourFather)}${sub(T('Hail Mary', 'Ave Maria'), P.hailMary)}<div style="height:10px"></div>${para(p.text)}`;
    h += sec(k + 1, esc(p.title), rowBody(step, stat), false, '', k, step++);
  });
  if (D.closing) h += sec('✝', esc(D.closingTitle), rowBody(step, para(D.closing)), false, 'c', null, step++);
  h += sec(
    '★',
    esc(D.promisesTitle),
    (D.promisesIntro ? `<p>${esc(D.promisesIntro)}</p>` : '') +
      `<ol class="promises">${D.promises.map(t => `<li><span>${esc(t)}</span></li>`).join('')}</ol>` +
      (D.promisesNote ? `<p class="pnote">${esc(D.promisesNote)}</p>` : ''),
    false,
    'c'
  );
  // mark-today button
  let act = '';
  if (c) {
    const t = todayIdx(c),
      tot = total(c);
    if (count(c) >= tot)
      act = `<button class="btn" disabled style="width:100%">${T('Completed. Deo gratias.', 'Perfectum. Deo gratias.')}</button>`;
    else if (t < tot && !c.prayed[t])
      act = `<button class="btn primary" id="sheetMark" style="width:100%">${T('I prayed today · mark it', 'Hodie oravi · nota')}</button>`;
    else if (t < tot)
      act = `<button class="btn" disabled style="width:100%">${T('Today is marked. God bless you.', 'Hodie notatum est. Deus te benedicat.')}</button>`;
    else {
      const m = missedList(c);
      if (m.length)
        act = `<button class="btn primary" id="sheetMakeUp" data-i="${m[0]}" style="width:100%">${T(`Mark ${dayName(c, m[0])} as made up`, `Dies ${m[0] + 1} suppletus · nota`)}</button>`;
    }
  } else
    act = `<button class="btn primary" id="sheetBegin" style="width:100%">${T('Begin this devotion', 'Hanc devotionem incipe')}</button>`;
  h += `<div id="doneSlot" style="margin-top:18px">${act}</div>`;
  h += `<p style="margin-top:14px"><a href="${esc(SOURCE_URL[kind])}" target="_blank" rel="noopener" style="font-family:var(--f-ui);font-size:14px;color:var(--blue);font-weight:500">${T('Source: The Work of God', 'Fons: The Work of God')} ↗</a></p>`;
  $('prayBody').innerHTML = h + `<div id="praySpacer" aria-hidden="true"></div>`;
  applyProgress();
}

/* Progress cards: days prayed, streak, finish, Our Fathers */
/* ---------- stats ---------- */
function drawStats() {
  const c = current(),
    el = $('stats');
  if (!c) {
    const tot = KINDS[kind].years * YEAR_DAYS,
      per = KINDS[kind].perDay;
    el.innerHTML = `<div class="stat"><span class="label">Days</span><b>${nf(tot)}</b></div><div class="stat"><span class="label">Each day</span><b>${per} <small>prayers</small></b></div><div class="stat wide"><span class="label">Our Fathers &amp; Hail Marys</span><b>${nf(tot * per)} <small>of each</small></b></div>`;
    return;
  }
  const tot = total(c),
    cnt = count(c),
    per = KINDS[c.kind].perDay,
    pr = projected(c),
    st = streak(c);
  const pct = ((cnt / tot) * 100).toFixed(1);
  el.innerHTML = `<div class="stat"><span class="label">Days prayed</span><b>${nf(cnt)} <small>/ ${nf(tot)}</small></b><div class="bar"><i style="width:${pct}%"></i></div></div>
    <div class="stat"><span class="label">Current streak</span><b>${st} <small>${st === 1 ? 'day' : 'days'}</small></b></div>
    <div class="stat"><span class="label">${pr ? 'Projected finish' : 'Finished'}</span><b style="font-size:19px">${pr ? fmtShortY(pr) : fmtShortY(c.completedAt || new Date())}</b></div>
    <div class="stat"><span class="label">${c.kind === 'twelve' ? 'This year' : 'Missed so far'}</span><b>${c.kind === 'twelve' ? `${yearCount(c, locate(c, todayIdx(c)).y)} <small>/ 365</small>` : `${missedList(c).length} <small>days</small>`}</b></div>
    <div class="stat wide"><span class="label">Our Fathers &amp; Hail Marys prayed</span><b>${nf(cnt * per)} <small>of each, toward ${nf(tot * per)}</small></b><div class="bar"><i style="width:${pct}%"></i></div></div>`;
}

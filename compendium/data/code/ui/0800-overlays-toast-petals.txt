/* Pop-ups, toasts, rose petals and the celebration */
/* ---------- overlays, toast, petals ---------- */
function show(id) {
  $(id).hidden = false;
}
function hide(id) {
  $(id).hidden = true;
  // an achievement held back while its sheet was open (the Shroud, the Latin) shows once that sheet closes
  if (achPending.length) setTimeout(flushAch, 350);
}
document.querySelectorAll('.overlay').forEach(o =>
  o.addEventListener('click', e => {
    if (e.target === o) hide(o.id);
  })
);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.querySelectorAll('.overlay:not([hidden])').forEach(o => hide(o.id));
});
let toastT;
function toast(msg) {
  let t = document.querySelector('.toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'toast';
    t.setAttribute('role', 'status');
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastT);
  toastT = setTimeout(() => (t.hidden = true), 3400);
}
function petals() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < 44; i++) {
    const p = document.createElement('div');
    p.className = 'petal-fall';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.setProperty('--dx', Math.random() * 120 - 60 + 'px');
    p.style.setProperty('--rot', Math.random() * 720 - 360 + 'deg');
    p.style.animationDuration = 3 + Math.random() * 3 + 's';
    p.style.animationDelay = Math.random() * 1.5 + 's';
    if (i % 3 === 0) p.style.background = 'var(--gold)';
    else if (i % 3 === 1) p.style.background = 'var(--crimson-light)';
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 8000);
  }
}
function celebrate(c) {
  const per = KINDS[c.kind].perDay,
    tot = total(c);
  $('celebText').textContent =
    c.kind === 'one'
      ? `You have prayed the fifteen prayers every day for a whole year: ${nf(tot * per)} Our Fathers and ${nf(tot * per)} Hail Marys, honoring each of Our Lord’s wounds. Thanks be to God.`
      : `You have completed all twelve years of the seven prayers: ${nf(tot * per)} Our Fathers and ${nf(tot * per)} Hail Marys in honor of the Precious Blood. Thanks be to God.`;
  show('celebOverlay');
  petals();
}
$('celebDone').onclick = () => hide('celebOverlay');

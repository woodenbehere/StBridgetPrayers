/* Medal pictures and the achievement screens */
const ACH_ICONS = {
  cross: '<path d="M-3,-13h6v8h8v6h-8v14h-6V1h-8v-6h8z"/>',
  flame: '<path d="M0,-14C5,-7 9,-3 9,3A9,9 0 0 1 -9,3C-9,-2 -6,-5 -4,-8C-3,-4 -1,-2 1,-2C2,-6 1,-10 0,-14Z"/>',
  drop: '<path d="M0,-14C6,-5 8,-1 8,3A8,8 0 0 1 -8,3C-8,-1 -6,-5 0,-14Z"/>',
  crown: '<path d="M-12,7L-13,-7L-6,-1L0,-11L6,-1L13,-7L12,7Z"/><rect x="-12" y="9" width="24" height="4" rx="1"/>',
  star: '<polygon points="0,-14 3.5,-4.6 13.3,-4.3 5.6,1.8 8.2,11.3 0,5.8 -8.2,11.3 -5.6,1.8 -13.3,-4.3 -3.5,-4.6"/>',
  book: '<path d="M-12,-10C-7,-11 -3,-10 -1,-8V11C-3,9 -7,8 -12,9Z"/><path d="M12,-10C7,-11 3,-10 1,-8V11C3,9 7,8 12,9Z"/>',
  laurel:
    '<path d="M0,12C-9,8 -12,0 -11,-10M0,12C9,8 12,0 11,-10" fill="none" stroke-width="2.4"/><ellipse cx="-11" cy="-3" rx="2.4" ry="4.2" transform="rotate(-25 -11 -3)"/><ellipse cx="-9" cy="5" rx="2.4" ry="4.2" transform="rotate(-50 -9 5)"/><ellipse cx="11" cy="-3" rx="2.4" ry="4.2" transform="rotate(25 11 -3)"/><ellipse cx="9" cy="5" rx="2.4" ry="4.2" transform="rotate(50 9 5)"/><path d="M-3,-6h6v4h4v4h-4v8h-6V2h-4v-4h4z"/>',
};
function medalSvg(a, earned, glint) {
  const cat = ACH_CATS.find(c => c.id === a.cat),
    ic = ACH_ICONS[cat.icon],
    uid = 'm' + Math.random().toString(36).slice(2, 7);
  if (!earned)
    return `<svg viewBox="-32 -32 64 64" aria-hidden="true"><circle r="27" fill="var(--bead)" stroke="var(--bead-edge)" stroke-width="1.5"/><circle r="21" fill="none" stroke="var(--bead-edge)" stroke-width="1" stroke-dasharray="2 2.5"/><g fill="var(--bead-edge)" stroke="var(--bead-edge)" opacity=".8">${ic}</g></svg>`;
  return `<svg viewBox="-32 -32 64 64" aria-hidden="true"${glint ? ' class="medal-glint"' : ''}><defs><radialGradient id="${uid}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#f6e3a4"/><stop offset=".55" stop-color="#d4a94c"/><stop offset="1" stop-color="#9c7424"/></radialGradient></defs>
    <circle r="28" fill="#7d1624"/><circle r="25.5" fill="url(#${uid})" stroke="#8a6418" stroke-width="1"/><circle r="20.5" fill="none" stroke="#fbeec4" stroke-width="1" opacity=".7"/>
    <g fill="#7d1624" stroke="#7d1624">${ic}</g></svg>`;
}
function achProgress(a, S) {
  return Math.min(a.v(S), a.goal);
}
function medalBtn(a, S, small) {
  const earned = !!(state.ach && state.ach[a.id]),
    cur = achProgress(a, S);
  const prog =
    !earned && a.goal > 1 ? `<span class="mp"><i style="width:${((cur / a.goal) * 100).toFixed(1)}%"></i></span>` : '';
  return `<button class="medal-btn${earned ? '' : ' locked'}" data-ach="${a.id}" aria-label="${esc(a.name)}: ${earned ? 'earned' : 'not yet earned'}">${medalSvg(a, earned)}${small ? '' : `<span class="mn">${esc(a.name)}</span>${prog}`}</button>`;
}
function drawAchCard(S) {
  const el = $('achCard');
  if (!el) return;
  S = S || achStats();
  const got = ACHIEVEMENTS.filter(a => state.ach && state.ach[a.id]);
  const recent = [...got].sort((a, b) => state.ach[b.id].localeCompare(state.ach[a.id])).slice(0, 4);
  const next = ACHIEVEMENTS.filter(a => !(state.ach && state.ach[a.id]))
    .sort((a, b) => achProgress(b, S) / b.goal - achProgress(a, S) / a.goal)
    .slice(0, Math.max(0, 4 - recent.length));
  el.innerHTML = `<div class="ach-head"><h2>Achievements</h2><span>${got.length} of ${ACHIEVEMENTS.length}</span></div>
    <div class="ach-bar"><i style="width:${((got.length / ACHIEVEMENTS.length) * 100).toFixed(1)}%"></i></div>
    <div class="ach-row">${[...recent, ...next].map(a => medalBtn(a, S, true)).join('')}<button class="link-btn ach-more" id="achOpen">View all ›</button></div>`;
  $('achOpen').onclick = openAch;
}
function openAch() {
  const S = achStats(),
    got = ACHIEVEMENTS.filter(a => state.ach && state.ach[a.id]).length;
  $('achSub').textContent = `${got} of ${ACHIEVEMENTS.length} earned. Tap a medal to see what it honors.`;
  $('achBody').innerHTML = ACH_CATS.map(
    c =>
      `<div class="ach-cat">${esc(c.name)}</div><div class="ach-grid">${ACHIEVEMENTS.filter(a => a.cat === c.id)
        .map(a => medalBtn(a, S))
        .join('')}</div>`
  ).join('');
  show('achOverlay');
  $('achOverlay').querySelector('.sheet').scrollTop = 0;
}
function openAchDetail(id) {
  const a = ACHIEVEMENTS.find(x => x.id === id);
  if (!a) return;
  const S = achStats(),
    when = state.ach && state.ach[id],
    cur = achProgress(a, S);
  $('achDMedal').innerHTML = medalSvg(a, !!when, !!when);
  $('achDTitle').textContent = a.name;
  $('achDDesc').textContent = a.desc;
  $('achDProg').innerHTML = when
    ? `<p class="meta">Earned ${fmtDate(when)}</p>`
    : a.goal > 1
      ? `<div class="sh-bar"><i style="width:${((cur / a.goal) * 100).toFixed(1)}%"></i></div><p class="meta">${nf(cur)} of ${nf(a.goal)}</p>`
      : `<p class="meta">Not yet earned</p>`;
  show('achDetailOverlay');
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-ach]');
  if (b) openAchDetail(b.dataset.ach);
});
$('achClose').onclick = () => hide('achOverlay');
$('achDClose').onclick = () => hide('achDetailOverlay');

/* One year / Twelve years switch and render() */
/* ---------- devotion switch ---------- */
function drawKind() {
  $('eyebrow').textContent = KINDS[kind].eyebrow;
  [...$('kindSeg').children].forEach(b => b.setAttribute('aria-pressed', b.dataset.kind === kind));
  $('newBtn').textContent = KINDS[kind].newBtn;
  $('shroudBtnTitle').textContent = kind === 'one' ? 'The 5,475 Wounds' : 'The 7 Bloodsheds';
  $('shroudBtnSub').textContent =
    kind === 'one' ? 'See your prayers on the Shroud' : 'See your twelve years on the Shroud';
}
$('kindSeg').addEventListener('click', e => {
  const b = e.target.closest('[data-kind]');
  if (!b || b.dataset.kind === kind) return;
  kind = b.dataset.kind;
  state.defaultKind = kind;
  editing = false;
  save();
  render();
});

function render() {
  syncView();
  drawKind();
  drawIntent();
  drawCrown();
  drawNav();
  drawStats();
  drawNote();
  drawHistory();
  const S = achStats(); // worked out once, for both
  checkAch(S);
  drawAchCard(S);
  const c = current();
  $('prayBtn').textContent = c && count(c) >= total(c) ? 'The Prayers' : 'Today’s Prayers';
}

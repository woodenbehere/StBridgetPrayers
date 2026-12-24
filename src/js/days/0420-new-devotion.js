/* Starting a new year (or twelve years) */
/* ---------- new devotion ---------- */
let pickedJournal = null,
  newKind = 'one';
function drawNewPick() {
  const open = journal().filter(j => !j.usedIn);
  $('newPick').innerHTML = open.length
    ? `<div class="j-head">From your journal</div><div class="pick-chips">${open.map(j => `<button type="button" data-jid="${j.id}" class="${j.id === pickedJournal ? 'sel' : ''}" aria-pressed="${j.id === pickedJournal}">${esc(j.text)}</button>`).join('')}</div>`
    : '';
}
function drawNewKind() {
  [...$('kindPick').children].forEach(b => b.setAttribute('aria-pressed', b.dataset.kind === newKind));
  const c = state.commitments.find(x => x.id === state.current[newKind]);
  $('newTitle').textContent = newKind === 'one' ? 'Begin a new year of prayer' : 'Begin twelve years of prayer';
  $('newMeta').textContent =
    `Starting today, ${fmtDate(new Date())}.` +
    (c && count(c) < total(c)
      ? ` Your current ${newKind === 'one' ? 'year' : 'twelve years'} (${nf(count(c))} of ${nf(total(c))} days) will stay in your list so you can resume it.`
      : '');
}
function openNew(text, jid) {
  newKind = kind;
  pickedJournal = jid || null;
  $('newIntent').value = typeof text === 'string' ? text : '';
  drawNewKind();
  drawNewPick();
  show('newOverlay');
  setTimeout(() => $('newIntent').focus(), 50);
}
$('newBtn').onclick = () => openNew();
$('kindPick').addEventListener('click', e => {
  const b = e.target.closest('[data-kind]');
  if (b) {
    newKind = b.dataset.kind;
    drawNewKind();
  }
});
$('newPick').addEventListener('click', e => {
  const b = e.target.closest('[data-jid]');
  if (!b) return;
  const j = journal().find(x => x.id === b.dataset.jid);
  if (!j) return;
  if (pickedJournal === j.id) {
    pickedJournal = null;
    $('newIntent').value = '';
  } else {
    pickedJournal = j.id;
    $('newIntent').value = j.text;
  }
  drawNewPick();
});
$('newCancel').onclick = () => hide('newOverlay');
$('newGo').onclick = () => {
  const now = new Date().toISOString();
  const c = {
    id: uidGen(),
    kind: newKind,
    intention: $('newIntent').value.trim(),
    start: now,
    createdAt: Date.now(),
    prayed: {},
    madeUp: {},
    reflections: {},
    completedAt: null,
  };
  const pj = pickedJournal && journal().find(x => x.id === pickedJournal);
  if (pj) {
    pj.usedIn = c.id;
    pj.usedAt = now;
  }
  pickedJournal = null;
  state.commitments.push(c);
  state.current[newKind] = c.id;
  kind = newKind;
  state.defaultKind = kind;
  editing = false;
  view.cid = null;
  save();
  hide('newOverlay');
  render();
  toast(
    kind === 'one'
      ? 'Your year of prayer has begun. Tap today’s bead when you’ve prayed.'
      : 'Your twelve years have begun. Tap today’s bead when you’ve prayed.'
  );
};

/* Your years of prayer: the history list */
/* ---------- history ---------- */
function drawHistory() {
  const list = [...state.commitments].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)),
    h = $('hist');
  if (!list.length) {
    h.innerHTML = `<li class="empty-hist">Each year of prayer you begin will be listed here, with its intention and dates.</li>`;
    return;
  }
  h.innerHTML = list
    .map(c => {
      const cnt = count(c),
        tot = total(c),
        complete = cnt >= tot,
        isCur = c.id === state.current[c.kind] && c.kind === kind;
      const end = complete ? `Finished ${fmtShortY(c.completedAt)}` : `${nf(cnt)} of ${nf(tot)} days`;
      const chip =
        `<span class="chip kind">${KINDS[c.kind].chip}</span>` +
        (isCur
          ? `<span class="chip">Current</span>`
          : complete
            ? `<span class="chip done">Complete</span>`
            : `<span class="chip">In progress</span>`);
      return `<li class="hist-item"><button class="hist-btn" data-open="${c.id}" aria-label="${isCur ? 'Showing' : complete ? 'View' : 'Resume'}: ${esc(c.intention || 'no intention written')}"><div class="hist-body">${chip}<p class="hist-intent">${c.intention ? esc(c.intention) : "<span style='opacity:.6'>No intention written</span>"}</p><div class="minibar"><i style="width:${((cnt / tot) * 100).toFixed(1)}%"></i></div><div class="meta">Began ${fmtShortY(c.start)} · ${end}</div></div><span class="hist-go">${isCur ? '' : complete ? 'View' : 'Resume'}</span></button></li>`;
    })
    .join('');
}
$('hist').addEventListener('click', e => {
  const b = e.target.closest('[data-open]');
  if (!b) return;
  const c = state.commitments.find(x => x.id === b.dataset.open);
  if (!c) return;
  kind = c.kind;
  state.defaultKind = kind;
  state.current[kind] = c.id;
  view.cid = null;
  editing = false;
  save();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

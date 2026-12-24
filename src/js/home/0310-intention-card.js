/* The Praying for intention card */
/* ---------- intention card ---------- */
let editing = false;
function drawIntent() {
  const c = current(),
    el = $('intentCard');
  if (!c) {
    el.innerHTML = `<span class="label">Your intention</span><p class="intent-text empty">${kind === 'one' ? 'Begin your year of prayer and write the intention you are bringing to Our Lord.' : 'Begin your twelve years of prayer and write the intention you are bringing to Our Lord.'}</p>`;
    return;
  }
  const done = count(c) >= total(c);
  const status = done
    ? `Began ${fmtShortY(c.start)} · Completed ${fmtShortY(c.completedAt)}`
    : `Began ${fmtDate(c.start)}`;
  if (editing) {
    el.innerHTML = `<label class="label" for="editIntent">Your intention</label><textarea id="editIntent">${esc(c.intention || '')}</textarea>
      <div class="intent-row"><span class="meta">${status}</span><span><button class="link-btn" id="editCancel">Cancel</button> <button class="link-btn" id="editSave">Save</button></span></div>`;
    $('editIntent').focus();
    $('editCancel').onclick = () => {
      editing = false;
      drawIntent();
    };
    $('editSave').onclick = () => {
      c.intention = $('editIntent').value.trim();
      editing = false;
      save();
      render();
      toast('Intention saved');
    };
    return;
  }
  el.innerHTML = `<span class="label">Praying for</span>
    <p class="intent-text${c.intention ? '' : ' empty'}">${c.intention ? esc(c.intention) : 'No intention written yet.'}</p>
    <div class="intent-row"><span class="meta">${status}</span><button class="link-btn" id="editBtn">Edit intention</button></div>`;
  $('editBtn').onclick = () => {
    editing = true;
    drawIntent();
  };
}

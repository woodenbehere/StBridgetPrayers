/* Reflections on a prayed day */
function drawDayRefl() {
  const c = current(),
    r = reflOf(c, popupI);
  $('dayRefl').hidden = !r;
  $('dayReflActs').hidden = !r;
  $('dayRowRefl').hidden = !!r;
  if (r) $('dayReflText').textContent = r.text;
}
let reflDelArmed = false;
function openRefl() {
  const c = current();
  if (!c || popupI === null) return;
  const r = reflOf(c, popupI);
  $('reflTitle').textContent = `${dayName(c, popupI)} reflection`;
  $('reflMeta').textContent =
    (c.intention ? `Praying for: ${c.intention}` : '') +
    (r ? `${c.intention ? ' · ' : ''}Last saved ${fmtShort(r.updatedAt)}` : '');
  $('reflText').value = r ? r.text : '';
  reflDelArmed = false;
  $('reflDelete').textContent = 'Delete reflection';
  $('reflDelete').hidden = !r;
  hide('dayOverlay');
  show('reflOverlay');
  setTimeout(() => $('reflText').focus(), 50);
}
$('dayRefBtn').onclick = openRefl;
$('reflEdit').onclick = openRefl;
$('reflView').onclick = () => {
  const c = current(),
    r = reflOf(c, popupI);
  if (!r) return;
  $('viewTitle').textContent = `${dayName(c, popupI)} reflection`;
  $('viewMeta').textContent = `${fmtDate(dateOf(c, popupI))} · Last saved ${fmtShort(r.updatedAt)}`;
  $('viewText').textContent = r.text;
  hide('dayOverlay');
  show('viewOverlay');
};
$('viewClose').onclick = () => {
  hide('viewOverlay');
  drawDayRefl();
  show('dayOverlay');
};
$('reflDel').onclick = () => {
  const b = $('reflDel');
  if (b.textContent === 'Delete') {
    b.textContent = 'Tap again to delete';
    return;
  }
  b.textContent = 'Delete';
  const c = current();
  if (c && c.reflections) delete c.reflections[popupI];
  save();
  render();
  drawDayRefl();
  toast('Reflection deleted');
};
$('reflCancel').onclick = () => {
  hide('reflOverlay');
  drawDayRefl();
  show('dayOverlay');
};
$('reflSave').onclick = () => {
  const c = current();
  if (!c || popupI === null) return;
  const t = $('reflText').value.trim();
  c.reflections = c.reflections || {};
  if (t) c.reflections[popupI] = { text: t, updatedAt: new Date().toISOString() };
  else delete c.reflections[popupI];
  save();
  render();
  hide('reflOverlay');
  toast(t ? 'Reflection saved' : 'Reflection removed');
};
$('reflDelete').onclick = () => {
  if (!reflDelArmed) {
    reflDelArmed = true;
    $('reflDelete').textContent = 'Tap again to delete this reflection';
    return;
  }
  const c = current();
  if (c && c.reflections) delete c.reflections[popupI];
  save();
  render();
  hide('reflOverlay');
  toast('Reflection deleted');
};

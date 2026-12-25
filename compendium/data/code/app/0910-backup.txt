/* Save and restore a backup */
/* ---------- backup / restore ---------- */
$('exportBtn').onclick = () => {
  // the prayers, plus the look (theme, language, text size); never the PIN
  const data = Object.assign({}, state, { settings: { theme, lang, size: sizeI } });
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'st-bridget-backup-' + new Date().toISOString().slice(0, 10) + '.json';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
  toast('Backup saved to your downloads');
};
$('importBtn').onclick = () => $('importFile').click();
// "2 devotions · 214 days prayed · 3 intentions in the journal · saved Nov 3, 2026"
function backupSummary(d) {
  const cs = d.commitments || [],
    days = cs.reduce((n, c) => n + Object.keys(c.prayed || {}).length, 0),
    j = (d.journal || []).length,
    parts = [
      cs.length === 1 ? '1 devotion' : `${cs.length} devotions`,
      `${nf(days)} ${days === 1 ? 'day' : 'days'} prayed`,
    ];
  if (j) parts.push(j === 1 ? '1 intention in the journal' : `${j} intentions in the journal`);
  if (d.updatedAt) parts.push('saved ' + fmtDate(new Date(d.updatedAt)));
  return parts.join(' · ');
}
let restoreData = null;
$('importFile').onchange = e => {
  const f = e.target.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const d = JSON.parse(r.result);
      if (!d || !Array.isArray(d.commitments)) throw 0;
      // say what's in the file and what's on the phone, and ask before replacing anything
      restoreData = d;
      $('restoreFile').textContent = backupSummary(d);
      $('restoreHere').textContent =
        state.commitments.length || journal().length ? backupSummary(state) : 'Nothing yet';
      show('restoreOverlay');
    } catch (err) {
      toast('That file isn’t a St Bridget backup');
    }
    e.target.value = '';
  };
  r.readAsText(f);
};
$('restoreNo').onclick = () => {
  restoreData = null;
  hide('restoreOverlay');
};
$('restoreSaveFirst').onclick = () => $('exportBtn').click();
$('restoreYes').onclick = () => {
  const d = restoreData;
  if (!d) return;
  restoreData = null;
  const st = d.settings;
  delete d.settings;
  state = Object.assign(blankState(), d);
  kind = state.defaultKind === 'twelve' ? 'twelve' : 'one';
  view.cid = null;
  clearDayKeys();
  if (st) {
    try {
      if (THEMES.includes(st.theme)) localStorage.setItem(THEME_KEY, (theme = st.theme));
      if (st.lang === 'la' || st.lang === 'en') localStorage.setItem(LS_KEY + '-lang', (lang = st.lang));
      if (st.size >= 0 && st.size < SIZES.length) localStorage.setItem(LS_KEY + '-size', (sizeI = st.size));
    } catch (e) {}
    applyTheme();
    applySize();
  }
  save();
  hide('restoreOverlay');
  render();
  toast('Backup restored');
};

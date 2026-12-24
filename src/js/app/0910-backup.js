/* Save and restore a backup */
/* ---------- backup / restore ---------- */
$('exportBtn').onclick = () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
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
$('importFile').onchange = e => {
  const f = e.target.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const d = JSON.parse(r.result);
      if (!d || !Array.isArray(d.commitments)) throw 0;
      state = Object.assign(blankState(), d);
      kind = state.defaultKind === 'twelve' ? 'twelve' : 'one';
      view.cid = null;
      save();
      render();
      toast('Backup restored');
    } catch (err) {
      toast('That file isn’t a St Bridget backup');
    }
    e.target.value = '';
  };
  r.readAsText(f);
};

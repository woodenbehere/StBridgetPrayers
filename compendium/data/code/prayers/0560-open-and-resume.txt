/* Opening the sheet and picking up where you left off */
function redrawKeepingPlace() {
  // (applyProgress runs inside drawPrayers)
  const sh = $('prayOverlay').querySelector('.sheet'),
    y = sh.scrollTop,
    open = [...$('prayBody').querySelectorAll('details')].map(d => d.open);
  drawPrayers();
  [...$('prayBody').querySelectorAll('details')].forEach((d, i) => {
    if (i < open.length) d.open = open[i];
  });
  sh.scrollTop = y;
}
function openPrayers() {
  drawPrayers();
  show('prayOverlay');
  $('prayOverlay').querySelector('.sheet').scrollTop = 0;
  resumePlace();
}
/* Pick up where I left off: when today's prayers are partly said, open the section holding the
   next-prayer box and jump straight to it (just under the sticky header). With every prayer said but
   today not yet marked, jump to the mark button. Not started, or already finished today: stay at the top. */
function resumePlace() {
  const c = current();
  if (c) {
    const t = todayIdx(c);
    if (c.prayed[t]) return;
  }
  if (!Object.values(bdCounts()).some(n => n > 0)) return;
  const body = $('prayBody'),
    sh = $('prayOverlay').querySelector('.sheet'),
    slot = body.querySelector('.next-slot');
  let t;
  if (slot) {
    const sec = slot.closest('details.psec');
    if (sec) sec.open = true;
    t = slot.closest('li') || sec;
  } else t = $('doneSlot');
  alignTo(t);
}
// put t just under the sticky header (growing the bottom spacer if t is near the end)
function alignTo(t) {
  if (!t) return;
  const sh = $('prayOverlay').querySelector('.sheet');
  requestAnimationFrame(() => {
    const top = Math.max(
      0,
      sh.scrollTop +
        t.getBoundingClientRect().top -
        sh.getBoundingClientRect().top -
        sh.querySelector('.sheet-head').offsetHeight -
        4
    );
    const sp = $('praySpacer');
    for (let k = 0; k < 3; k++) {
      const room = sh.scrollHeight - sp.offsetHeight - sh.clientHeight;
      sp.style.height = Math.max(0, top - room) + 'px';
    }
    sh.scrollTop = top;
  });
}
// controller: if the prayer you're on is folded shut, open it and bring it to the top (true = it was shut)
function padReveal() {
  const slot = $('prayBody').querySelector('.next-slot'),
    sec = slot && slot.closest('details.psec');
  if (!sec || sec.open) return false;
  $('prayBody')
    .querySelectorAll('details.psec[open]')
    .forEach(d => {
      if (d !== sec) d.open = false;
    });
  sec.open = true;
  alignTo(sec);
  return true;
}
$('prayBtn').onclick = openPrayers;
$('prayClose').onclick = () => hide('prayOverlay');

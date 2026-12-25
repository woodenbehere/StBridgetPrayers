/* Start-up: relock after 2 minutes, first draw, offline support */
// lock again after the page has been in the background for 2 minutes. On returning, redraw (today may have
// changed); turn the crown back to today's month only after those 2 minutes or when the day has changed.
let hiddenAt = 0,
  hiddenDay = '';
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    hiddenAt = Date.now();
    hiddenDay = todayKey();
  } else {
    const long = hiddenAt && Date.now() - hiddenAt > 120000;
    if (long && $('lockScreen').hidden) lock();
    if (long || hiddenDay !== todayKey()) view.cid = null;
    render();
  }
});
render();
lock();
$('noJsNote').hidden = true;
/* ---------- installable app support ---------- */
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
// ask the browser to keep this app's saved data even when storage runs low
try {
  navigator.storage && navigator.storage.persist && navigator.storage.persist();
} catch (e) {}

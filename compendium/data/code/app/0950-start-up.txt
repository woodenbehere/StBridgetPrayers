/* Start-up: relock after 2 minutes, first draw, offline support */
// lock again after the page has been in the background for 2 minutes; refresh "today" when returning
let hiddenAt = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) hiddenAt = Date.now();
  else {
    if (hiddenAt && Date.now() - hiddenAt > 120000 && $('lockScreen').hidden) lock();
    view.cid = null;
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

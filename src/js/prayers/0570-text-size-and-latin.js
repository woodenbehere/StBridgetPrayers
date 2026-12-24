/* Text size a / A and the Latin toggle */
// text size for the prayers (a / A), remembered between visits
const SIZES = [0.8, 0.9, 1, 1.12, 1.25, 1.4, 1.6];
let sizeI = 2;
try {
  const v = +localStorage.getItem(LS_KEY + '-size');
  if (v >= 0 && v < SIZES.length && localStorage.getItem(LS_KEY + '-size') !== null) sizeI = v;
} catch (e) {}
function applySize() {
  $('prayBody').style.setProperty('--ps', SIZES[sizeI]);
  $('sizeDown').disabled = sizeI === 0;
  $('sizeUp').disabled = sizeI === SIZES.length - 1;
}
function setSize(d) {
  sizeI = Math.max(0, Math.min(SIZES.length - 1, sizeI + d));
  try {
    localStorage.setItem(LS_KEY + '-size', sizeI);
  } catch (e) {}
  applySize();
}
$('sizeDown').onclick = () => setSize(-1);
$('sizeUp').onclick = () => setSize(1);
applySize();
$('langBtn').onclick = () => {
  lang = lang === 'la' ? 'en' : 'la';
  if (lang === 'la') flagAch('latin');
  try {
    localStorage.setItem(LS_KEY + '-lang', lang);
  } catch (e) {}
  redrawKeepingPlace();
};

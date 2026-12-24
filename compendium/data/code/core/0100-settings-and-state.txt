/* Devotion settings, helpers and the saved state */
const KINDS = {
  one: {
    years: 1,
    perDay: 15,
    label: 'One year',
    eyebrow: 'Fifteen prayers · One year',
    newBtn: 'Start a New Year',
    chip: '1 year',
  },
  twelve: {
    years: 12,
    perDay: 7,
    label: 'Twelve years',
    eyebrow: 'Seven prayers · Twelve years',
    newBtn: 'Begin 12 Years',
    chip: '12 years',
  },
};
const YEAR_DAYS = 365;
const LS_KEY = 'stbridget-data',
  THEME_KEY = 'stbridget-theme';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const uidGen = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const nf = n => n.toLocaleString();

function blankState() {
  return { commitments: [], current: { one: null, twelve: null }, defaultKind: 'one', journal: [], updatedAt: 0 };
}
/** @type {AppState} */
let state = blankState();
try {
  const raw = localStorage.getItem(LS_KEY);
  if (raw) {
    const s = JSON.parse(raw);
    if (s && Array.isArray(s.commitments)) state = Object.assign(blankState(), s);
  }
} catch (e) {}
if (!state.current) state.current = { one: null, twelve: null };
let kind = state.defaultKind === 'twelve' ? 'twelve' : 'one';

function save() {
  state.updatedAt = Date.now();
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
  } catch (e) {}
}
function current() {
  return state.commitments.find(c => c.id === state.current[kind]) || null;
}

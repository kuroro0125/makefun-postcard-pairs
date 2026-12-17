// Saved progression persistence with an in-memory fallback when storage is absent.
export const SAVE_KEY = 'postcard-pairs-save-v1';

let memoryFallback = null;

export function defaultSave() {
  return {
    unlocked: 1,
    stars: {},
    best: {},
    album: [],
    achievements: [],
    totalScore: 0,
    clears: 0,
    finds: 0,
    bestCombo: 0,
    dailyDone: '',
    dailyBest: 0,
    freeClears: 0,
    settings: { muted: false, zoom: true },
  };
}

function storage() {
  try {
    if (typeof localStorage !== 'undefined' && localStorage) return localStorage;
  } catch (e) { /* storage blocked */ }
  return null;
}

export function loadSave() {
  const base = defaultSave();
  try {
    const store = storage();
    const raw = store ? store.getItem(SAVE_KEY) : memoryFallback;
    if (!raw) return base;
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (!parsed || typeof parsed !== 'object') return base;
    const merged = Object.assign(base, parsed);
    merged.settings = Object.assign({ muted: false, zoom: true }, parsed.settings || {});
    if (!merged.stars || typeof merged.stars !== 'object') merged.stars = {};
    if (!merged.best || typeof merged.best !== 'object') merged.best = {};
    if (!Array.isArray(merged.album)) merged.album = [];
    if (!Array.isArray(merged.achievements)) merged.achievements = [];
    return merged;
  } catch (e) {
    return base;
  }
}

export function storeSave(s) {
  try {
    const raw = JSON.stringify(s);
    const store = storage();
    if (store) store.setItem(SAVE_KEY, raw);
    else memoryFallback = raw;
  } catch (e) {
    try { memoryFallback = JSON.stringify(s); } catch (e2) { /* give up quietly */ }
  }
}

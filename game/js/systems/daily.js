// Today's Post: the daily seed, rotating destination and round parameters.
import { THEMES } from '../data/themes.js';

function parts(date) {
  const d = date instanceof Date ? date : new Date(date);
  return { y: d.getFullYear(), m: d.getMonth() + 1, day: d.getDate() };
}

export function dailySeed(date = new Date()) {
  const { y, m, day } = parts(date);
  const pad = (n) => String(n).padStart(2, '0');
  return 'daily-' + y + '-' + pad(m) + '-' + pad(day);
}

export function dailyThemeId(date = new Date()) {
  const { y, m, day } = parts(date);
  const dayNumber = Math.floor(Date.UTC(y, m - 1, day) / 86400000);
  const idx = ((dayNumber % THEMES.length) + THEMES.length) % THEMES.length;
  return THEMES[idx].id;
}

export function dailyParams(date = new Date()) {
  return {
    themeId: dailyThemeId(date),
    seed: dailySeed(date),
    diffCount: 6,
    density: 26,
    timeSec: 75,
    hints: 2,
  };
}

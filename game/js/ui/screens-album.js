// Stamp album screen: collected destination stamps (mini painted scenes) plus honours.
import { THEMES } from '../data/themes.js';
import { STAMP_CATALOG } from '../data/stamps.js';
import { ALBUM_NOTES } from '../data/album.js';
import { ACHIEVEMENTS } from '../data/achievements.js';
import { STAGES } from '../data/stages.js';
import { generateScene } from '../systems/scene.js';
import { drawBackground } from './backgrounds.js';
import { drawObject } from './shapes.js';

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

// Paint a real miniature of the destination: the theme backdrop plus a
// seeded scene's objects, cover-cropped into the stamp window. Locked
// stamps get the same scene drained to a grey silhouette under a "?".
function paintStamp(canvas, theme, collected) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  const scene = generateScene({
    themeId: theme.id, seed: 'stamp-' + theme.id, diffCount: 3, density: 16,
  });
  ctx.save();
  if (!collected) ctx.filter = 'grayscale(1) brightness(0.72) contrast(0.9)';
  const s = Math.max(w / 800, h / 600);
  ctx.translate((w - 800 * s) / 2, (h - 600 * s) / 2);
  ctx.scale(s, s);
  drawBackground(ctx, theme, 800, 600, 0);
  const objects = scene.left.slice().sort((a, b) => (a.layer - b.layer) || (a.y - b.y));
  for (const obj of objects) drawObject(ctx, { ...obj, r: obj.r * 1.45 }, 0);
  ctx.restore();
  if (!collected) {
    ctx.save();
    ctx.font = '900 54px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(23,49,61,0.55)';
    ctx.strokeText('?', w / 2, h / 2 + 2);
    ctx.fillStyle = 'rgba(255,250,240,0.92)';
    ctx.fillText('?', w / 2, h / 2 + 2);
    ctx.restore();
  }
}

export function albumScreen(save, cb = {}) {
  const el = document.createElement('div');
  el.className = 'sheet album-sheet';
  const owned = new Set(save.album || []);
  const earned = new Set(save.achievements || []);
  const stampByTheme = new Map((STAMP_CATALOG || []).map((s) => [s.themeId, s]));
  const bestStars = {};
  for (const stage of STAGES) {
    const s = (save.stars || {})[stage.id] || 0;
    bestStars[stage.themeId] = Math.max(bestStars[stage.themeId] || 0, s);
  }
  let stamps = '';
  for (const theme of THEMES) {
    const stamp = stampByTheme.get(theme.id) || { stampName: theme.name, denomination: '10' };
    const has = owned.has(theme.id);
    const stars = bestStars[theme.id] || 0;
    let starText = '';
    for (let i = 0; i < 3; i++) starText += i < stars ? '★' : '☆';
    stamps += `
      <div class="stamp${has ? '' : ' locked'}">
        <div class="art"><canvas class="stamp-art" width="320" height="168"
          data-theme="${esc(theme.id)}" data-has="${has ? '1' : ''}"
          role="img" aria-label="${has ? esc(stamp.stampName) : 'Undelivered stamp'}"></canvas></div>
        <div class="denom">${esc(stamp.denomination)}</div>
        <div class="sname">${has ? esc(stamp.stampName) : 'Undelivered…'}</div>
        <div class="note">${has ? esc(ALBUM_NOTES[theme.id] || theme.mood || '') : `Clear a ${esc(theme.name)} pair to collect this stamp.`}</div>
        <div class="sstars">${has ? starText : ''}</div>
      </div>`;
  }
  let achs = '';
  for (const ach of ACHIEVEMENTS) {
    const has = earned.has(ach.id);
    achs += `
      <div class="ach${has ? '' : ' locked'}">
        <div class="glyph">${has ? esc(ach.glyph || '★') : '?'}</div>
        <div><div class="aname">${esc(ach.name)}</div><div class="adesc">${esc(ach.desc)}</div></div>
      </div>`;
  }
  el.innerHTML = `
    <div class="sheet-head">
      <div><h1>Stamp Album</h1>
      <p class="lede">${owned.size} of ${THEMES.length} destination stamps collected · ${earned.size} of ${ACHIEVEMENTS.length} honours earned.</p></div>
      <button class="btn" data-act="back" type="button">← Bureau</button>
    </div>
    <div class="stamp-grid">${stamps}</div>
    <h2 class="chapter-title">Bureau Honours</h2>
    <div class="ach-list">${achs}</div>`;
  el.querySelector('[data-act="back"]').addEventListener('click', () => { if (cb.onBack) cb.onBack(); else if (cb.onMap) cb.onMap(); });
  const themeById = new Map(THEMES.map((t) => [t.id, t]));
  el.querySelectorAll('canvas.stamp-art').forEach((canvas) => {
    const theme = themeById.get(canvas.dataset.theme);
    if (theme) paintStamp(canvas, theme, !!canvas.dataset.has);
  });
  return el;
}

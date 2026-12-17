// Route map screen: 16 delivery stages grouped into four chapters.
import { STAGES } from '../data/stages.js';
import { CHAPTERS } from '../data/chapters.js';
import { THEME_BY_ID } from '../data/themes.js';

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}
function starsText(n) {
  let out = '';
  for (let i = 0; i < 3; i++) out += i < n ? '★' : '☆';
  return out;
}

export function stageMap(save, cb = {}) {
  const el = document.createElement('div');
  el.className = 'sheet';
  const byN = new Map(STAGES.map((s) => [s.n, s]));
  const chapters = (CHAPTERS && CHAPTERS.length)
    ? CHAPTERS
    : [{ name: 'All Routes', stageNs: STAGES.map((s) => s.n) }];
  let body = '';
  for (const chapter of chapters) {
    body += `<h2 class="chapter-title">${esc(chapter.name)}</h2><div class="route-grid">`;
    for (const n of chapter.stageNs) {
      const stage = byN.get(n);
      if (!stage) continue;
      const theme = THEME_BY_ID[stage.themeId] || {};
      const locked = stage.n > (save.unlocked || 1);
      const stars = (save.stars || {})[stage.id] || 0;
      const best = (save.best || {})[stage.id] || 0;
      body += `
        <button class="route-card" type="button" data-stage="${esc(stage.id)}" ${locked ? 'disabled' : ''}>
          <div class="n">ROUTE ${stage.n} ${locked ? '· 🔒 LOCKED' : ''}</div>
          <div class="t">${esc(stage.title)}</div>
          <div class="dest">✉ ${esc(theme.name || stage.themeId)}</div>
          <div class="brief">${esc(stage.brief || '')}</div>
          <div class="meta"><span>🔎 ${stage.diffs} differences</span><span>🕐 ${stage.timeSec}s</span><span>💡 ${stage.hints} hints</span></div>
          <div class="stars">${starsText(stars)}</div>
          ${best ? `<div class="best">Best score ${best}</div>` : ''}
        </button>`;
    }
    body += '</div>';
  }
  el.innerHTML = `
    <div class="sheet-head">
      <div><h1>🗺 Delivery Route Map</h1>
      <p class="lede">Stamp each pair before its train leaves. Clearing a route opens the next.</p></div>
      <button class="btn" data-act="back" type="button">← Bureau</button>
    </div>${body}`;
  el.querySelector('[data-act="back"]').addEventListener('click', () => { if (cb.onBack) cb.onBack(); else if (cb.onMap) cb.onMap(); });
  el.querySelectorAll('[data-stage]').forEach((btn) => {
    btn.addEventListener('click', () => { if (cb.onStage) cb.onStage(btn.dataset.stage); });
  });
  return el;
}

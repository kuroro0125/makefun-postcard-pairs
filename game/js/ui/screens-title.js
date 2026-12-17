// Title screen: bureau menu card with rank, totals and mode buttons.
import { TITLE_TAGLINE } from '../data/lines.js';
import { RANKS } from '../data/album.js';
import { STAGES } from '../data/stages.js';
import { rankFor } from '../systems/scoring.js';

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

export function titleScreen(save, cb = {}) {
  const el = document.createElement('div');
  el.className = 'title-overlay';
  const cleared = Object.keys(save.stars || {}).length;
  const nextStage = STAGES.find((s) => s.n === Math.min(save.unlocked || 1, 16)) || STAGES[0];
  const rank = rankFor(save.totalScore || 0, RANKS);
  el.innerHTML = `
    <div class="title-card">
      <div class="title-kicker">✉ THE TWIN POSTCARD BUREAU ✉</div>
      <h1>POSTCARD<br>PAIRS</h1>
      <p class="title-tagline">${esc(TITLE_TAGLINE)}</p>
      <div class="title-stats">
        <span class="title-stat">Rank <b>${esc(rank)}</b></span>
        <span class="title-stat">Total score <b>${save.totalScore || 0}</b></span>
        <span class="title-stat">Routes stamped <b>${cleared} / 16</b></span>
        <span class="title-stat">Stamps <b>${(save.album || []).length} / 18</b></span>
      </div>
      <div class="menu">
        <button class="btn primary" data-act="play" type="button">▶ Continue — Route ${nextStage.n}: ${esc(nextStage.title)}
          <small>Find every difference before the mail train leaves</small></button>
        <div class="menu-row">
          <button class="btn gold" data-act="daily" type="button">📮 Today's Post<small>A fresh pair every day</small></button>
          <button class="btn" data-act="free" type="button">🖼 Blank Postcard<small>Free play, random destination</small></button>
        </div>
        <div class="menu-row">
          <button class="btn" data-act="stages" type="button">🗺 Route Map<small>16 delivery routes</small></button>
          <button class="btn" data-act="album" type="button">🏷 Stamp Album<small>Collection &amp; honours</small></button>
        </div>
        <button class="btn" data-act="help" type="button">❓ How to Play</button>
      </div>
      <div class="title-foot">CLICK EITHER POSTCARD · KEYS H HINT · Z ZOOM · M SOUND · ESC PAUSE</div>
    </div>`;
  const actions = {
    play: cb.onPlay, daily: cb.onDaily, free: cb.onFree,
    stages: cb.onStages, album: cb.onAlbum, help: cb.onHelp,
  };
  el.querySelectorAll('[data-act]').forEach((btn) => {
    btn.addEventListener('click', () => { const fn = actions[btn.dataset.act]; if (fn) fn(); });
  });
  return el;
}

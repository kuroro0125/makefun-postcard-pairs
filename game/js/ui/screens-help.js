// Help screen: how a clerk checks a twin postcard pair.
import { HOW_TO } from '../data/lines.js';

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

export function helpScreen(cb = {}) {
  const el = document.createElement('div');
  el.className = 'sheet';
  const items = (HOW_TO || []).map((line) => `<li>${esc(line)}</li>`).join('');
  el.innerHTML = `
    <div class="sheet-head">
      <div><h1>❓ How to Play</h1>
      <p class="lede">Every scenic postcard is printed as a near-identical pair. Check both before the mail train leaves.</p></div>
      <button class="btn" data-act="back" type="button">← Bureau</button>
    </div>
    <ol class="help-list">${items}</ol>
    <h2 class="chapter-title">Clerk's Shortcuts</h2>
    <div class="help-keys">
      <span class="key-chip"><b>Click / Tap</b> mark a difference</span>
      <span class="key-chip"><b>H</b> hint (−100 pts)</span>
      <span class="key-chip"><b>Z</b> magnifier zoom</span>
      <span class="key-chip"><b>M</b> sound on/off</span>
      <span class="key-chip"><b>Esc</b> pause</span>
    </div>
    <p class="lede">Scoring: each find pays more inside a combo and with time to spare.
    A wrong mark costs an ink drop, 2 seconds and 25 points. Clear a route to collect
    its destination stamp and open the next delivery.</p>
    <button class="btn primary" data-act="play" type="button">▶ Start Checking</button>`;
  el.querySelector('[data-act="back"]').addEventListener('click', () => { if (cb.onBack) cb.onBack(); else if (cb.onMap) cb.onMap(); });
  el.querySelector('[data-act="play"]').addEventListener('click', () => { if (cb.onPlay) cb.onPlay(); });
  return el;
}

// Result card: clear celebration with score breakdown, or a fail with missed differences.
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

export function resultScreen(result, cb = {}) {
  const el = document.createElement('div');
  const clear = !!result.clear;
  // Fail card sits low over a light dim so the revealed missed-difference
  // rings stay visible on both panels behind/around it.
  el.className = 'result-overlay ' + (clear ? 'clear' : 'fail');
  let stars = '';
  for (let i = 0; i < 3; i++) stars += i < (result.stars || 0) ? '★' : '<span class="dim">★</span>';
  const missed = (result.missed || []).map((d) =>
    `<li>${esc(typeof d === 'string' ? d : (d.label || d.type || 'a difference'))}</li>`).join('');
  el.innerHTML = `
    <div class="result-card">
      <div class="result-stamp">${clear ? '✉ Stamped &amp; Sent' : '↩ Returned to Sender'}</div>
      <h2>${clear ? 'Pair Delivered!' : 'The Train Has Left…'}</h2>
      <p class="result-line">${esc(result.line || '')}</p>
      ${clear ? `<div class="result-stars">${stars}</div>` : ''}
      <div class="breakdown">
        <div class="row"><span>Differences found</span><b>${result.found || 0} / ${result.total || 0}</b></div>
        <div class="row"><span>Finding score</span><b>${result.baseScore == null ? (result.score || 0) : result.baseScore}</b></div>
        ${clear ? `<div class="row"><span>Delivery bonus</span><b>+${result.bonus || 0}</b></div>` : ''}
        <div class="row"><span>Mistakes · hints used</span><b>${result.mistakes || 0} · ${result.hintsUsed || 0}</b></div>
        <div class="row"><span>Time left</span><b>${Math.max(0, Math.ceil(result.timeLeft || 0))}s</b></div>
        <div class="row total"><span>Total score</span><b>${result.score || 0}</b></div>
      </div>
      ${!clear && missed ? `<div class="missed"><h3>Still hiding in the pair</h3><ul>${missed}</ul></div>` : ''}
      ${!clear && result.reason ? `<p class="result-line">${esc(result.reason)}</p>` : ''}
      <div class="result-actions">
        ${clear && result.canNext ? '<button class="btn primary" data-act="next" type="button">Next Route →</button>' : ''}
        <button class="btn gold" data-act="retry" type="button">${clear ? '↻ Replay' : '↻ Try Again'}</button>
        <button class="btn" data-act="map" type="button">🗺 Route Map</button>
        <button class="btn" data-act="home" type="button">✉ Bureau</button>
      </div>
    </div>`;
  const actions = { next: cb.onNext, retry: cb.onRetry, map: cb.onMap, home: cb.onHome || cb.onBack };
  el.querySelectorAll('[data-act]').forEach((btn) => {
    btn.addEventListener('click', () => { const fn = actions[btn.dataset.act]; if (fn) fn(); });
  });
  return el;
}

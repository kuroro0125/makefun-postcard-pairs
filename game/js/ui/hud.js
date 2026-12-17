// HUD renderer: builds the chip bar once, then updates live values in place.
// Icons are inline SVG (flame, ink drop, bulb, clock, magnifier, speaker,
// pause) so the bar renders identically everywhere, no emoji font needed.
const svg = (body, cls = 'hud-icon') =>
  `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;
const ICON = {
  flame: svg('<path fill="#e8762c" d="M12 1.8c.6 3.2-.7 5-2.2 6.6C8.4 9.9 7 11.4 7 13.8A5 5 0 0 0 17 13.8c0-1.7-.8-3-1.7-4.3-.3 1-.9 1.7-1.8 2.2.4-3.4-.2-7-1.5-9.9z"/><path fill="#f2c14e" d="M12 21.6a3.4 3.4 0 0 1-3.4-3.4c0-1.5 1-2.6 1.9-3.6.6-.7 1.1-1.4 1.5-2.3.4.9.9 1.6 1.5 2.3.9 1 1.9 2.1 1.9 3.6A3.4 3.4 0 0 1 12 21.6z"/>'),
  drop: svg('<path fill="currentColor" d="M12 2.6c0 0-6.2 7.6-6.2 12a6.2 6.2 0 0 0 12.4 0c0-4.4-6.2-12-6.2-12z"/><ellipse cx="9.6" cy="15.4" rx="1.5" ry="2.3" fill="rgba(255,255,255,.45)" transform="rotate(-18 9.6 15.4)"/>', 'hud-icon drop-icon'),
  bulb: svg('<path fill="#f2c14e" stroke="#b4831c" stroke-width="1.4" d="M12 3a6 6 0 0 1 3.5 10.9c-.6.4-1 1-1.1 1.8H9.6c-.1-.8-.5-1.4-1.1-1.8A6 6 0 0 1 12 3z"/><path stroke="#8a5d10" stroke-width="1.8" stroke-linecap="round" d="M9.8 18.6h4.4M10.6 21h2.8"/>'),
  clock: svg('<circle cx="12" cy="12" r="8.6" fill="#fffaf0" stroke="#14505e" stroke-width="2"/><path stroke="#c8433c" stroke-width="2.2" stroke-linecap="round" d="M12 7.4V12l3.2 2"/>'),
  zoom: svg('<circle cx="10.5" cy="10.5" r="6.4" fill="rgba(47,111,159,.16)" stroke="#14505e" stroke-width="2.4"/><path stroke="#14505e" stroke-width="2.8" stroke-linecap="round" d="M15.4 15.4 21 21"/>'),
  soundOn: svg('<path fill="#14505e" d="M4 9.4v5.2h3.4L12.6 19V5L7.4 9.4H4z"/><path fill="none" stroke="#14505e" stroke-width="2" stroke-linecap="round" d="M15.6 9.2a4 4 0 0 1 0 5.6M18.2 6.8a7.4 7.4 0 0 1 0 10.4"/>'),
  soundOff: svg('<path fill="#6b7c83" d="M4 9.4v5.2h3.4L12.6 19V5L7.4 9.4H4z"/><path stroke="#c8433c" stroke-width="2.2" stroke-linecap="round" d="M16 9.6l5 4.8M21 9.6l-5 4.8"/>'),
  pause: svg('<rect x="6" y="4.6" width="4.2" height="14.8" rx="1.2" fill="#14505e"/><rect x="13.8" y="4.6" width="4.2" height="14.8" rx="1.2" fill="#14505e"/>'),
};
export function renderHud(el, state, cb = {}) {
  el._cb = cb;
  if (!el.dataset.built) {
    el.dataset.built = '1';
    el.innerHTML = `
      <div class="chip stage-chip"><span class="label">Delivery</span>
        <span class="value" data-f="title"></span><span class="sub" data-f="sub"></span></div>
      <div class="chip"><span class="label">Differences found</span>
        <span class="pips" data-f="pips"></span>
        <span class="found-note" data-f="foundNote"></span></div>
      <div class="chip timer-chip"><span class="label">Mail train leaves in</span>
        <span class="timer-row"><span class="timer-clock" data-icon="clock"></span>
        <span class="value" data-f="time"></span><span class="found-note">seconds left</span></span>
        <span class="timer-bar"><span class="timer-fill" data-f="timerFill" style="display:block"></span></span></div>
      <div class="chip"><span class="label">Ink drops</span>
        <span class="hearts" data-f="hearts"></span></div>
      <div class="chip score-chip"><span class="label">Score</span>
        <span class="value" data-f="score">0</span></div>
      <div class="chip combo-chip"><span class="label">Combo</span>
        <span class="value" data-f="combo">—</span>
        <span class="combo-decay"><span class="combo-decay-fill" data-f="comboFill" style="display:block"></span></span></div>
      <div class="hud-buttons">
        <button class="hud-btn hint-btn" data-act="hint" type="button"><span class="btn-icon" data-icon="bulb"></span> Hint<span data-f="hintCount"></span><small>−100 pts · H</small></button>
        <button class="hud-btn" data-act="zoom" type="button"><span class="btn-icon" data-icon="zoom"></span><small>Zoom · Z</small></button>
        <button class="hud-btn" data-act="mute" type="button"><span class="btn-icon" data-f="muteIcon"></span><small>Sound · M</small></button>
        <button class="hud-btn" data-act="pause" type="button"><span class="btn-icon" data-icon="pause"></span><small>Pause · Esc</small></button>
      </div>`;
    el.querySelectorAll('[data-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = el._cb || {};
        const act = btn.dataset.act;
        if (act === 'hint' && c.onHint) c.onHint();
        else if (act === 'zoom' && c.onZoom) c.onZoom();
        else if (act === 'mute' && c.onMute) c.onMute();
        else if (act === 'pause' && c.onPause) c.onPause();
      });
    });
    el.querySelectorAll('[data-icon]').forEach((n) => { n.innerHTML = ICON[n.dataset.icon] || ''; });
    el._f = {};
    el.querySelectorAll('[data-f]').forEach((n) => { el._f[n.dataset.f] = n; });
  }
  const f = el._f;
  f.title.textContent = state.title || '';
  f.sub.textContent = state.sub || '';
  const found = state.found || 0, total = state.total || 0;
  if (el._pipKey !== found + '/' + total) {
    el._pipKey = found + '/' + total;
    let html = '';
    for (let i = 0; i < total; i++) html += `<span class="pip${i < found ? ' filled' : ''}"></span>`;
    f.pips.innerHTML = html;
    f.foundNote.textContent = `${found} / ${total} found · ${total - found} left`;
  }
  const secs = Math.max(0, Math.ceil(state.timeLeft || 0));
  f.time.textContent = String(secs);
  const frac = state.timeTotal > 0 ? Math.max(0, Math.min(1, state.timeLeft / state.timeTotal)) : 0;
  f.timerFill.style.width = (frac * 100).toFixed(1) + '%';
  f.timerFill.classList.toggle('low', secs <= 10);
  const lives = state.lives == null ? 5 : state.lives;
  const maxLives = state.maxLives || 5;
  if (el._heartKey !== lives + '/' + maxLives) {
    el._heartKey = lives + '/' + maxLives;
    let html = '';
    for (let i = 0; i < maxLives; i++) html += `<span class="${i < lives ? 'on' : 'off'}">${ICON.drop}</span>`;
    f.hearts.innerHTML = html;
    f.hearts.title = `${lives} of ${maxLives} ink drops left`;
  }
  f.score.textContent = String(state.score || 0);
  const combo = state.combo || 0;
  if (el._comboKey !== combo) {
    el._comboKey = combo;
    f.combo.innerHTML = combo >= 2 ? `${ICON.flame} x${combo}` : (combo === 1 ? 'x1' : '—');
  }
  f.comboFill.style.width = (Math.max(0, Math.min(1, state.comboFrac || 0)) * 100).toFixed(1) + '%';
  const hints = state.hints == null ? 0 : state.hints;
  f.hintCount.textContent = `× ${hints}`;
  const hintBtn = el.querySelector('[data-act="hint"]');
  hintBtn.disabled = hints <= 0 || !!state.over;
  el.querySelector('[data-act="zoom"]').classList.toggle('active', !!state.zoom);
  const muteKey = state.muted ? 'off' : 'on';
  if (el._muteKey !== muteKey) {
    el._muteKey = muteKey;
    f.muteIcon.innerHTML = state.muted ? ICON.soundOff : ICON.soundOn;
  }
}

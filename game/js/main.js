// Main orchestration: screens, play loop, scoring, saves, achievements, shot/selftest modes.
import { THEMES, THEME_BY_ID } from './data/themes.js';
import { STAGES, STAGE_BY_ID } from './data/stages.js';
import { ACHIEVEMENTS } from './data/achievements.js';
import { RANKS } from './data/album.js';
import { CLEAR_LINES, FAIL_LINES, FIND_LINES, HINT_LINES } from './data/lines.js';
import { generateScene } from './systems/scene.js';
import { findPoints, clearBonus, starsFor, rankFor } from './systems/scoring.js';
import { defaultSave, loadSave, storeSave } from './systems/save.js';
import { dailySeed, dailyParams } from './systems/daily.js';
import { runSelfTests } from './systems/selftest.js';
import { drawPanel } from './ui/panel.js';
import { renderHud } from './ui/hud.js';
import { titleScreen } from './ui/screens-title.js';
import { stageMap } from './ui/screens-map.js';
import { albumScreen } from './ui/screens-album.js';
import { helpScreen } from './ui/screens-help.js';
import { resultScreen } from './ui/screens-result.js';
import { drawTitleScene } from './ui/title.js';
import { Bursts, Floaters } from './ui/effects.js';
import * as sfx from './ui/audio.js';

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const seedParam = params.get('seed');
const app = document.getElementById('app');
app.innerHTML = '<canvas id="title-canvas" width="1280" height="800"></canvas><main id="view"></main><div id="toasts"></div>';
const titleCanvas = document.getElementById('title-canvas');
const titleCtx = titleCanvas.getContext('2d');
const view = document.getElementById('view');
const toastsEl = document.getElementById('toasts');

let save = shot ? defaultSave() : loadSave();
if (!save.settings) save.settings = { muted: false, zoom: true };
let zoomOn = save.settings.zoom !== false;
sfx.setMuted(!!save.settings.muted);

const COMBO_WINDOW_MS = 7000;
let screen = 'title';
let G = null; // active game state
let lastTickSecond = -1;
let audioArmed = false;

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function persist() { if (!shot) storeSave(save); }

function toast(text, kind = '') {
  const el = document.createElement('div');
  el.className = 'toast' + (kind ? ' ' + kind : '');
  el.textContent = text;
  toastsEl.appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 450); }, 2600);
  while (toastsEl.children.length > 3) toastsEl.firstChild.remove();
}

function armAudio() {
  if (audioArmed) return;
  audioArmed = true;
  if (!save.settings.muted) sfx.bgmStart();
}
document.addEventListener('pointerdown', armAudio, { once: false });

const nav = {
  onPlay: () => { sfx.click(); startContinue(); },
  onStages: () => { sfx.click(); showMap(); },
  onDaily: () => { sfx.click(); startDaily(); },
  onFree: () => { sfx.click(); startFree(); },
  onAlbum: () => { sfx.click(); showAlbum(); },
  onHelp: () => { sfx.click(); showHelp(); },
  onStage: (id) => { sfx.click(); startStage(id); },
  onBack: () => { sfx.click(); showTitle(); },
  onMap: () => { sfx.click(); showMap(); },
  onHome: () => { sfx.click(); showTitle(); },
};

function setScreen(name, el) {
  screen = name;
  view.innerHTML = '';
  if (el) view.appendChild(el);
  titleCanvas.style.display = name === 'title' ? 'block' : 'none';
  window.scrollTo(0, 0);
}
function showTitle() { G = null; setScreen('title', titleScreen(save, nav)); }
function showMap() { G = null; setScreen('map', stageMap(save, nav)); }
function showAlbum() { G = null; setScreen('album', albumScreen(save, nav)); }
function showHelp() { G = null; setScreen('help', helpScreen(nav)); }

function startContinue() {
  const unlocked = Math.min(save.unlocked || 1, 16);
  const target = STAGES.find((s) => s.n === unlocked && !(save.stars || {})[s.id])
    || STAGES.find((s) => s.n === unlocked) || STAGES[0];
  startStage(target.id);
}
function startStage(id, seedOverride) {
  const stage = STAGE_BY_ID[id] || STAGES[0];
  startGame({
    mode: 'stage', stage,
    themeId: stage.themeId,
    seed: seedOverride || seedParam || `stage-${stage.n}-${Date.now()}`,
    diffCount: stage.diffs, density: stage.density,
    timeSec: stage.timeSec, hints: stage.hints,
    title: `Route ${stage.n}: ${stage.title}`,
  });
}
function startDaily() {
  const p = dailyParams(new Date());
  startGame({
    mode: 'daily', stage: null, themeId: p.themeId, seed: seedParam || p.seed,
    diffCount: p.diffCount, density: p.density, timeSec: p.timeSec, hints: p.hints,
    title: `Today's Post · ${dailySeed(new Date()).replace('daily-', '')}`,
  });
}
function startFree(seedOverride) {
  const theme = pick(THEMES);
  startGame({
    mode: 'free', stage: null, themeId: theme.id,
    seed: seedOverride || seedParam || `free-${Date.now()}`,
    diffCount: 5, density: 24, timeSec: 70, hints: 3,
    title: 'Blank Postcard',
  });
}

function startGame(cfg) {
  const theme = THEME_BY_ID[cfg.themeId];
  const scene = generateScene({
    themeId: cfg.themeId, seed: cfg.seed,
    diffCount: cfg.diffCount, density: cfg.density,
  });
  G = {
    ...cfg, theme, scene,
    found: new Set(), score: 0, combo: 0, comboMax: 0, comboUntil: 0,
    lives: 5, maxLives: 5, hints: cfg.hints, hintsUsed: 0, mistakes: 0,
    timeLeft: cfg.timeSec, timeTotal: cfg.timeSec,
    hintDiffId: null, hintUntil: 0,
    wrongMarks: { left: [], right: [] },
    hover: { left: null, right: null },
    bursts: { left: new Bursts(), right: new Bursts() },
    floaters: { left: new Floaters(), right: new Floaters() },
    paused: false, over: false, resultApplied: false, baseScore: 0, bonus: 0,
    revealDiffIds: new Set(),
  };
  lastTickSecond = -1;
  const wrap = document.createElement('div');
  wrap.className = 'play-wrap';
  wrap.innerHTML = `
    <div class="hud" id="hud"></div>
    <div class="panels">
      ${['left', 'right'].map((side) => `
      <section class="postcard" data-side="${side}">
        <div class="nameplate">
          <span class="nameplate-text">
            <span class="dest">${esc(theme.name)}</span>
            <span class="sub">${esc(theme.sub || theme.mood || '')}</span>
          </span>
          <span class="postmark">TWIN<br>POST</span>
        </div>
        <div class="panel-wrap" data-wrap="${side}">
          <canvas width="800" height="600" data-canvas="${side}"></canvas>
          <span class="panel-tag">${side === 'left' ? 'ORIGINAL' : 'COPY No.2'}</span>
        </div>
      </section>`).join('')}
    </div>
    <div id="overlay"></div>`;
  setScreen('play', wrap);
  G.hudEl = wrap.querySelector('#hud');
  G.overlayEl = wrap.querySelector('#overlay');
  G.canvases = {}; G.wraps = {}; G.cards = {};
  for (const side of ['left', 'right']) {
    G.canvases[side] = wrap.querySelector(`[data-canvas="${side}"]`);
    G.wraps[side] = wrap.querySelector(`[data-wrap="${side}"]`);
    G.cards[side] = wrap.querySelector(`.postcard[data-side="${side}"]`);
    attachPanelInput(side);
  }
  updateHud();
}

function attachPanelInput(side) {
  const canvas = G.canvases[side];
  const toScene = (ev) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((ev.clientX - rect.left) / rect.width) * 800,
      y: ((ev.clientY - rect.top) / rect.height) * 600,
      fx: (ev.clientX - rect.left) / rect.width,
      fy: (ev.clientY - rect.top) / rect.height,
    };
  };
  canvas.addEventListener('pointerdown', (ev) => {
    ev.preventDefault();
    const p = toScene(ev);
    handleClick(side, p.x, p.y);
  });
  canvas.addEventListener('pointermove', (ev) => {
    if (!G) return;
    const p = toScene(ev);
    // Mirrored crosshair + synchronized zoom: both postcards scale around
    // the same percentage point so the pair stays directly comparable.
    for (const s of ['left', 'right']) {
      G.hover[s] = { x: p.x, y: p.y };
      if (zoomOn) {
        G.canvases[s].style.transformOrigin =
          `${(p.fx * 100).toFixed(1)}% ${(p.fy * 100).toFixed(1)}%`;
        G.wraps[s].classList.add('zoomed');
      }
    }
  });
  canvas.addEventListener('pointerleave', () => {
    if (!G) return;
    for (const s of ['left', 'right']) {
      G.hover[s] = null;
      G.wraps[s].classList.remove('zoomed');
    }
  });
}

function updateHud() {
  if (!G || !G.hudEl) return;
  const now = performance.now();
  renderHud(G.hudEl, {
    title: G.title,
    sub: `${G.theme.name} — ${G.theme.sub || ''}`,
    found: G.found.size, total: G.scene.diffs.length,
    timeLeft: G.timeLeft, timeTotal: G.timeTotal,
    lives: G.lives, maxLives: G.maxLives,
    score: G.score, combo: G.combo,
    comboFrac: G.combo > 0 ? Math.max(0, (G.comboUntil - now) / COMBO_WINDOW_MS) : 0,
    hints: G.hints, zoom: zoomOn, muted: !!save.settings.muted, over: G.over,
  }, { onHint: useHint, onZoom: toggleZoom, onMute: toggleMute, onPause: togglePause });
}

function handleClick(side, x, y) {
  if (!G || G.over || G.paused) return;
  const now = performance.now();
  // Nearest unfound difference within its generous hit disc.
  let best = null, bestDist = Infinity;
  for (const diff of G.scene.diffs) {
    if (G.found.has(diff.id)) continue;
    const d = Math.hypot(x - diff.x, y - diff.y);
    if (d <= diff.hitR && d < bestDist) { best = diff; bestDist = d; }
  }
  if (best) {
    G.found.add(best.id);
    const timeLeftFrac = Math.max(0, G.timeLeft / G.timeTotal);
    const points = findPoints(G.combo, timeLeftFrac);
    G.score += points;
    G.combo += 1;
    G.comboMax = Math.max(G.comboMax, G.combo);
    G.comboUntil = now + COMBO_WINDOW_MS;
    if (G.hintDiffId === best.id) G.hintDiffId = null;
    for (const s of ['left', 'right']) {
      G.bursts[s].add(best.x, best.y, '#f2c14e');
      G.floaters[s].add(best.x, best.y - best.hitR * 0.7, `+${points}`);
    }
    sfx.find(G.combo);
    if (G.combo >= 3) toast(`🔥 Combo x${G.combo}! ${pick(FIND_LINES)}`);
    else if (G.found.size % 3 === 0 && G.found.size < G.scene.diffs.length) toast(pick(FIND_LINES));
    updateHud();
    if (G.found.size >= G.scene.diffs.length) finishGame(true);
    return;
  }
  // Clicking an already-found difference: gentle pulse, no penalty.
  for (const diff of G.scene.diffs) {
    if (G.found.has(diff.id) && Math.hypot(x - diff.x, y - diff.y) <= diff.hitR) {
      G.hintDiffId = diff.id;
      G.hintUntil = now + 600;
      sfx.click();
      return;
    }
  }
  // Wrong mark: lose an ink drop, 2 seconds and 25 points; combo resets.
  G.mistakes += 1;
  G.lives -= 1;
  G.timeLeft -= 2;
  G.score = Math.max(0, G.score - 25);
  G.combo = 0;
  G.wrongMarks[side].push({ x, y, until: now + 1100 });
  G.floaters[side].add(x, y - 26, '−25', '#c8433c');
  sfx.wrong();
  for (const s of ['left', 'right']) {
    G.cards[s].classList.remove('shake');
    void G.cards[s].offsetWidth;
    G.cards[s].classList.add('shake');
  }
  toast(G.lives > 0 ? `✗ Not a difference — ${G.lives} ink drop${G.lives === 1 ? '' : 's'} left.` : '✗ Out of ink!');
  updateHud();
  if (G.lives <= 0) finishGame(false, 'The ink ran dry before the pair was checked.');
  else if (G.timeLeft <= 0) finishGame(false, 'The mail train left with the pair unchecked.');
}

function useHint() {
  if (!G || G.over || G.paused || G.hints <= 0) return;
  const unfound = G.scene.diffs.filter((d) => !G.found.has(d.id));
  if (!unfound.length) return;
  const diff = pick(unfound);
  G.hints -= 1;
  G.hintsUsed += 1;
  G.score = Math.max(0, G.score - 100);
  G.hintDiffId = diff.id;
  G.hintUntil = performance.now() + 1600;
  sfx.hint();
  toast(`💡 ${pick(HINT_LINES)} (−100 pts)`);
  updateHud();
}

function toggleZoom() {
  zoomOn = !zoomOn;
  save.settings.zoom = zoomOn;
  persist();
  if (!zoomOn && G) for (const s of ['left', 'right']) G.wraps[s].classList.remove('zoomed');
  toast(zoomOn ? '🔍 Magnifier on — hover a postcard to zoom.' : '🔍 Magnifier off.');
  updateHud();
}
function toggleMute() {
  save.settings.muted = !save.settings.muted;
  sfx.setMuted(save.settings.muted);
  if (save.settings.muted) sfx.bgmStop();
  else { armAudio(); sfx.bgmStart(); }
  persist();
  toast(save.settings.muted ? '🔇 Sound off.' : '🔊 Sound on.');
  updateHud();
}
function togglePause(force) {
  if (!G || G.over) return;
  G.paused = force == null ? !G.paused : !!force;
  if (G.paused) {
    const el = document.createElement('div');
    el.className = 'result-overlay';
    el.innerHTML = `
      <div class="result-card pause-card">
        <div class="result-stamp">⏸ Held at the Counter</div>
        <h2>Paused</h2>
        <p class="result-line">The mail train waits for no one — except, briefly, for you.</p>
        <div class="menu">
          <button class="btn primary" data-act="resume" type="button">▶ Resume Checking</button>
          <button class="btn" data-act="restart" type="button">↻ Restart This Pair</button>
          <button class="btn" data-act="map" type="button">🗺 Route Map</button>
          <button class="btn" data-act="home" type="button">✉ Back to Bureau</button>
        </div>
      </div>`;
    el.querySelector('[data-act="resume"]').addEventListener('click', () => togglePause(false));
    el.querySelector('[data-act="restart"]').addEventListener('click', () => restartCurrent());
    el.querySelector('[data-act="map"]').addEventListener('click', () => showMap());
    el.querySelector('[data-act="home"]').addEventListener('click', () => showTitle());
    G.overlayEl.innerHTML = '';
    G.overlayEl.appendChild(el);
  } else {
    G.overlayEl.innerHTML = '';
  }
  sfx.click();
}
function restartCurrent() {
  if (!G) return;
  const { mode, stage } = G;
  if (mode === 'stage') startStage(stage.id);
  else if (mode === 'daily') startDaily();
  else startFree();
}

function checkAchievements(clear) {
  // Explicit per-id predicates matching data/achievements.js descriptions.
  // Called after this game's progression has been folded into `save`, so
  // save-derived counts already include the game that just finished.
  const newly = [];
  const owned = new Set(save.achievements || []);
  const starValues = Object.values(save.stars || {});
  const clearedStages = Object.keys(save.stars || {}).length;
  const threeStarStages = starValues.filter((v) => v === 3).length;
  const timeLeftFrac = G.timeTotal > 0 ? G.timeLeft / G.timeTotal : 0;
  const predicates = {
    'first-stamp': () => (save.clears || 0) >= 1,
    'clean-pair': () => clear && G.mistakes === 0,
    'sharp-eyes': () => Math.max(G.comboMax, save.bestCombo || 0) >= 5,
    'eagle-clerk': () => Math.max(G.comboMax, save.bestCombo || 0) >= 8,
    'daily-post': () => clear && G.mode === 'daily',
    'half-route': () => clearedStages >= 8,
    'full-route': () => clearedStages >= 16,
    'stamp-collector': () => (save.album || []).length >= 6,
    'album-complete': () => (save.album || []).length >= 18,
    'speedy-sorter': () => clear && timeLeftFrac >= 0.5,
    'no-hints': () => clear && G.hintsUsed === 0 && G.scene.diffs.length >= 6,
    'three-stars': () => threeStarStages >= 1,
    'star-route': () => threeStarStages >= 8,
    'blank-canvas': () => (save.freeClears || 0) >= 5,
    'hundred-finds': () => (save.finds || 0) >= 100,
    'postmaster': () => rankFor(save.totalScore || 0, RANKS) === 'Postmaster',
  };
  for (const ach of ACHIEVEMENTS) {
    if (owned.has(ach.id)) continue;
    const test = predicates[ach.id];
    if (test && test()) { owned.add(ach.id); newly.push(ach); }
  }
  save.achievements = [...owned];
  return newly;
}

function finishGame(clear, reason = '') {
  if (!G || G.over) return;
  G.over = true;
  G.baseScore = G.score;
  let stars = 0;
  if (clear) {
    G.bonus = clearBonus(Math.max(0, G.timeLeft), G.mistakes, G.hintsUsed);
    G.score += G.bonus;
    stars = starsFor({
      mistakes: G.mistakes,
      timeLeftFrac: Math.max(0, G.timeLeft / G.timeTotal),
      hintsUsed: G.hintsUsed,
    });
    sfx.clear(); sfx.stamp();
  } else {
    G.bonus = 0;
    // Reveal every missed difference with pulsing rings on BOTH panels;
    // the fail card sits low so the pair stays visible behind/around it.
    G.revealDiffIds = new Set(
      G.scene.diffs.filter((d) => !G.found.has(d.id)).map((d) => d.id));
    sfx.fail();
  }
  // Persist progression exactly once per game.
  if (!G.resultApplied) {
    G.resultApplied = true;
    save.finds = (save.finds || 0) + G.found.size;
    save.bestCombo = Math.max(save.bestCombo || 0, G.comboMax);
    if (clear) {
      save.clears = (save.clears || 0) + 1;
      save.totalScore = (save.totalScore || 0) + G.score;
      if (!save.album.includes(G.themeId)) save.album.push(G.themeId);
      if (G.mode === 'stage' && G.stage) {
        save.stars[G.stage.id] = Math.max(save.stars[G.stage.id] || 0, stars);
        save.best[G.stage.id] = Math.max(save.best[G.stage.id] || 0, G.score);
        save.unlocked = Math.max(save.unlocked || 1, Math.min(16, G.stage.n + 1));
      } else if (G.mode === 'daily') {
        save.dailyDone = dailySeed(new Date());
        save.dailyBest = Math.max(save.dailyBest || 0, G.score);
      } else if (G.mode === 'free') {
        save.freeClears = (save.freeClears || 0) + 1;
      }
    }
    const newly = checkAchievements(clear);
    persist();
    if (!shot) newly.forEach((ach, i) => {
      setTimeout(() => toast(`🏅 Honour earned: ${ach.glyph || ''} ${ach.name}`, 'ach'), 700 + i * 900);
    });
  }
  updateHud();
  const missed = G.scene.diffs.filter((d) => !G.found.has(d.id));
  const canNext = clear && G.mode === 'stage' && G.stage && G.stage.n < 16;
  const result = {
    clear, stars, score: G.score, baseScore: G.baseScore, bonus: G.bonus,
    found: G.found.size, total: G.scene.diffs.length,
    mistakes: G.mistakes, hintsUsed: G.hintsUsed,
    timeLeft: Math.max(0, G.timeLeft), missed, reason, canNext,
    line: clear ? pick(CLEAR_LINES) : pick(FAIL_LINES),
  };
  const show = () => {
    if (!G) return;
    G.overlayEl.innerHTML = '';
    G.overlayEl.appendChild(resultScreen(result, {
      onNext: () => { const next = STAGES.find((s) => s.n === G.stage.n + 1); if (next) startStage(next.id); },
      onRetry: () => restartCurrent(),
      onMap: () => showMap(),
      onHome: () => showTitle(),
    }));
  };
  if (shot) show();
  else setTimeout(show, clear ? 750 : 650);
}

document.addEventListener('keydown', (ev) => {
  const key = ev.key.toLowerCase();
  if (screen === 'play' && G) {
    if (key === 'h') useHint();
    else if (key === 'z') toggleZoom();
    else if (key === 'm') toggleMute();
    else if (key === 'escape') togglePause();
  } else if (key === 'm') {
    toggleMute();
  } else if (key === 'escape' && screen !== 'title') {
    showTitle();
  }
});
document.addEventListener('visibilitychange', () => {
  // rAF halts while hidden, so the timer effectively pauses with the tab.
  lastFrame = performance.now();
});

// ---- Render loop ----
let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (screen === 'title') {
    const w = titleCanvas.clientWidth || 1280;
    const h = titleCanvas.clientHeight || 800;
    if (titleCanvas.width !== Math.round(w) || titleCanvas.height !== Math.round(h)) {
      titleCanvas.width = Math.round(w);
      titleCanvas.height = Math.round(h);
    }
    drawTitleScene(titleCtx, titleCanvas.width, titleCanvas.height, now);
  } else if (screen === 'play' && G) {
    if (!G.over && !G.paused && !shot && document.visibilityState === 'visible') {
      G.timeLeft -= dt;
      if (G.combo > 0 && now > G.comboUntil) G.combo = 0;
      const secs = Math.ceil(G.timeLeft);
      if (secs <= 5 && secs > 0 && secs !== lastTickSecond) { lastTickSecond = secs; sfx.tick(); }
      if (G.timeLeft <= 0) {
        G.timeLeft = 0;
        updateHud();
        finishGame(false, 'The mail train left with the pair unchecked.');
      }
    }
    for (const side of ['left', 'right']) {
      const ctx = G.canvases[side].getContext('2d');
      drawPanel(ctx, G.scene, side, {
        found: G.found, hintDiffId: G.hintDiffId, hintUntil: G.hintUntil,
        wrongMarks: G.wrongMarks[side], hover: G.hover[side],
        revealDiffIds: G.revealDiffIds,
      }, now);
      G.bursts[side].draw(ctx, now);
      G.floaters[side].draw(ctx, now);
    }
    updateHud();
  }
  requestAnimationFrame(frame);
}

// ---- Shot / selftest / entry routing ----
function prefillShotSave() {
  save.totalScore = 18500;
  save.unlocked = 10;
  save.clears = 9;
  save.finds = 64;
  save.bestCombo = 6;
  save.album = THEMES.slice(0, 9).map((t) => t.id);
  save.achievements = ACHIEVEMENTS.slice(0, 6).map((a) => a.id);
  STAGES.slice(0, 9).forEach((s, i) => {
    save.stars[s.id] = i % 3 === 0 ? 3 : 2;
    save.best[s.id] = 1400 + i * 130;
  });
}
function bootShot(name) {
  prefillShotSave();
  if (name === 'title') {
    showTitle();
  } else if (name === 'album') {
    showAlbum();
  } else if (name === 'play' || name === 'clear' || name === 'fail') {
    // One staged run for all three shots: same stage, same seed, so
    // play -> clear/fail reads as a single game. Play state: 3 of 6 found,
    // score 1250 (after one wrong click and one hint), combo x3, 4 ink
    // drops, 2 hints left, 62% of the clock remaining.
    const stage = STAGES.find((s) => s.diffs === 6) || STAGES[5];
    startStage(stage.id, 'shot-play');
    const diffs = G.scene.diffs;
    diffs.slice(0, 3).forEach((d) => G.found.add(d.id));
    G.score = 1250;
    G.combo = 3;
    G.comboMax = 3;
    G.comboUntil = performance.now() + 4500;
    G.lives = 4;
    G.mistakes = 1;
    G.hints = 2;
    G.hintsUsed = Math.max(0, stage.hints - 2);
    G.timeLeft = G.timeTotal * 0.62;
    if (name === 'clear') {
      // The remaining three finds at combo 3/4/5 add ~675 points.
      diffs.slice(3).forEach((d) => G.found.add(d.id));
      G.score = 1925;
      G.combo = 6;
      G.comboMax = 6;
      G.timeLeft = G.timeTotal * 0.46;
      finishGame(true);
    } else if (name === 'fail') {
      // Four more wrong clicks and one more hint: ink runs dry.
      G.score = 1250 - 4 * 25 - 100;
      G.combo = 0;
      G.lives = 0;
      G.mistakes = 5;
      G.hints = 1;
      G.hintsUsed += 1;
      G.timeLeft = G.timeTotal * 0.25;
      finishGame(false, 'The ink ran dry before the pair was checked.');
    }
    updateHud();
  } else {
    showTitle();
  }
  requestAnimationFrame(() => requestAnimationFrame(() => { document.title = 'shot-ready'; }));
}
function bootSelfTest() {
  const results = runSelfTests();
  const passed = results.filter((r) => r.ok).length;
  const el = document.createElement('div');
  el.className = 'sheet';
  el.innerHTML = `
    <h1>Self-test: ${passed} / ${results.length} passed</h1>
    <p class="lede">${passed === results.length ? 'All checks green — the bureau is in order.' : 'Some checks failed; see below.'}</p>
    <div class="ach-list">
      ${results.map((r) => `
        <div class="ach${r.ok ? '' : ' locked'}">
          <div class="glyph">${r.ok ? '✓' : '✗'}</div>
          <div><div class="aname">${esc(r.name)}</div><div class="adesc">${esc(r.detail || '')}</div></div>
        </div>`).join('')}
    </div>`;
  setScreen('selftest', el);
  document.title = 'selftest-ready';
}

if (params.get('selftest') === '1') bootSelfTest();
else if (shot) bootShot(shot);
else if (params.get('stage')) {
  const n = parseInt(params.get('stage'), 10);
  const stage = STAGES.find((s) => s.n === n) || STAGES[0];
  startStage(stage.id);
} else if (seedParam) startFree(seedParam);
else showTitle();

requestAnimationFrame(frame);

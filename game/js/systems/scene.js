// Procedural postcard scene generation: seeded placement plus fair, clickable differences.
import { makeRng } from './rng.js';
import { rgbDist, farColor, contrastVs, hslToHex, hexToHsl, colorName } from './color.js';
import { simMinDist, cvdSafePair } from './cvd.js';
import { THEME_BY_ID } from '../data/themes.js';
import { KIND_BY_ID } from '../data/kinds.js';

export const PANEL_W = 800;
export const PANEL_H = 600;

const PATTERNS = ['stripes', 'dots', 'checker', 'cross', 'speckle'];
const PATTERN_TRANSITIONS = {
  plain: ['checker', 'cross'],
  stripes: ['dots', 'checker', 'speckle'],
  dots: ['stripes', 'cross'],
  checker: ['plain', 'stripes', 'speckle'],
  cross: ['plain', 'dots', 'speckle'],
  speckle: ['checker', 'cross', 'stripes'],
};
export const ALLOWED_PATTERN_TRANSITIONS = PATTERN_TRANSITIONS;

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);
const hitRFor = (r, floor) => clamp(Math.round(r * 1.45), floor, 58);

function synthCandidates(fromHex) {
  const { h } = hexToHsl(fromHex);
  const out = [];
  for (let step = 0; step < 24; step++) {
    const hue = h + step * 15;
    for (const l of [0.14, 0.28, 0.45, 0.62, 0.8]) out.push(hslToHex(hue, 0.88, l));
  }
  out.push('#101018', '#f8f8f2', '#ffd400', '#0047ff');
  return out;
}

// A replacement colour that clears BOTH fairness floors vs the original.
function fairReplacementColor(rng, theme, fromHex) {
  const paletteOk = theme.colors.filter(
    (c) => rgbDist(c, fromHex) >= 90 && cvdSafePair(c, fromHex)
  );
  if (paletteOk.length) {
    paletteOk.sort((a, b) => simMinDist(b, fromHex) - simMinDist(a, fromHex));
    return rng.pick(paletteOk.slice(0, Math.min(3, paletteOk.length)));
  }
  let best = null;
  let bestScore = -1;
  let bestSimOnly = null;
  let bestSim = -1;
  for (const c of synthCandidates(fromHex)) {
    const sim = simMinDist(c, fromHex);
    const rgb = rgbDist(c, fromHex);
    if (sim >= 60 && sim > bestSim) { bestSim = sim; bestSimOnly = c; }
    if (rgb >= 90 && sim >= 60) {
      const score = Math.min(sim, rgb);
      if (score > bestScore) { bestScore = score; best = c; }
    }
  }
  return best || bestSimOnly || farColor(rng, theme.colors, fromHex, 90);
}

// A vivid colour readable against both sky and ground, CVD floors included.
function backdropSafeColor(rng, theme) {
  const { sky, ground } = theme.palette;
  const ok = (c) =>
    contrastVs(c, sky) >= 90 && contrastVs(c, ground) >= 90 &&
    simMinDist(c, sky) >= 60 && simMinDist(c, ground) >= 60;
  const paletteOk = theme.colors.filter(ok);
  if (paletteOk.length) return rng.pick(paletteOk);
  let best = null;
  let bestScore = -1;
  let fallback = null;
  let fallbackScore = -1;
  const candidates = synthCandidates(sky).concat(synthCandidates(ground));
  for (const c of candidates) {
    const score = Math.min(
      contrastVs(c, sky), contrastVs(c, ground),
      simMinDist(c, sky) * 1.5, simMinDist(c, ground) * 1.5
    );
    if (score > fallbackScore) { fallbackScore = score; fallback = c; }
    if (ok(c) && score > bestScore) { bestScore = score; best = c; }
  }
  return best || fallback;
}

function placeObjects(rng, theme, density) {
  const kinds = theme.kinds.filter((k) => KIND_BY_ID[k]);
  const scale = density >= 32 ? 0.8 : density >= 27 ? 0.88 : density >= 22 ? 0.94 : 1;
  const placed = [];
  const kindCounts = {};
  for (let i = 0; i < density; i++) {
    let kind = rng.pick(kinds);
    for (let t = 0; t < 6 && (kindCounts[kind] || 0) >= 4; t++) kind = rng.pick(kinds);
    const def = KIND_BY_ID[kind];
    let r = Math.round(rng.int(def.baseR[0], def.baseR[1]) * scale);
    r = clamp(r, 14, 46);
    let spot = null;
    for (let attempt = 0; attempt < 900 && !spot; attempt++) {
      if (attempt > 0 && attempt % 300 === 0 && r > 15) r -= 2;
      const pad = attempt < 250 ? 12 : 6;
      const xLo = Math.max(55, r + 6), xHi = Math.min(745, PANEL_W - r - 6);
      const yRange = def.sky ? [60, 300] : [150, 545];
      const yLo = Math.max(yRange[0], r + 6), yHi = Math.min(yRange[1], PANEL_H - r - 6);
      const x = Math.round(xLo + rng.next() * (xHi - xLo));
      const y = Math.round(yLo + rng.next() * (yHi - yLo));
      let clear = true;
      for (const o of placed) {
        if (dist(x, y, o.x, o.y) < r + o.r + pad) { clear = false; break; }
      }
      if (clear) spot = { x, y };
    }
    if (!spot) {
      // Last resort: the emptiest sampled point at minimum radius (never overlaps).
      r = 14;
      let bestClear = -Infinity;
      for (let attempt = 0; attempt < 600; attempt++) {
        const x = Math.round(55 + rng.next() * 690);
        const y = Math.round(70 + rng.next() * 475);
        let minClear = Infinity;
        for (const o of placed) minClear = Math.min(minClear, dist(x, y, o.x, o.y) - o.r);
        if (minClear > bestClear) { bestClear = minClear; spot = { x, y }; }
      }
      r = clamp(Math.floor(bestClear - 6), 12, 20);
    }
    kindCounts[kind] = (kindCounts[kind] || 0) + 1;
    const color = rng.pick(theme.colors);
    placed.push({
      id: 'o' + (i + 1),
      kind,
      x: spot.x,
      y: spot.y,
      r,
      color,
      color2: farColor(rng, theme.colors, color, 70),
      pattern: rng.chance(0.25) ? rng.pick(PATTERNS) : 'plain',
      flip: rng.chance(0.5),
      rot: (rng.next() * 2 - 1) * 0.08,
      layer: 0,
    });
  }
  placed.sort((a, b) => a.y - b.y);
  placed.forEach((o, i) => { o.layer = i; });
  return placed;
}

function kindName(kind) {
  const def = KIND_BY_ID[kind];
  return def && def.name ? def.name.toLowerCase() : kind;
}

export function generateScene({ themeId, seed, diffCount, density }) {
  const theme = THEME_BY_ID[themeId];
  if (!theme) throw new Error('unknown theme: ' + themeId);
  const rng = makeRng(String(seed) + '|' + themeId);
  const left = placeObjects(rng, theme, density);

  // Try to build the full difference set; restart with shuffled hosts/types
  // if greedy stalls, then relax the hit-radius floor from 34 to 30.
  for (const floor of [34, 30]) {
    for (let restart = 0; restart < 80; restart++) {
      const result = tryBuildDiffs(rng, theme, left, diffCount, floor);
      if (result) {
        return { seed: String(seed), themeId, left, right: result.right, diffs: result.diffs };
      }
    }
  }
  // Extremely defensive fallback: smallest hit discs, whatever fits.
  const result = tryBuildDiffs(rng, theme, left, diffCount, 30, true);
  return { seed: String(seed), themeId, left, right: result.right, diffs: result.diffs };
}

function tryBuildDiffs(rng, theme, left, diffCount, floor, force) {
  const right = JSON.parse(JSON.stringify(left));
  const rightById = {};
  right.forEach((o) => { rightById[o.id] = o; });
  const diffs = [];
  const usedHosts = new Set();
  const bag = rng.shuffle(['color', 'missing', 'moved', 'size', 'shape', 'pattern', 'mirror', 'count']);
  let bagPos = 0;
  const hosts = rng.shuffle(left);

  const centreClear = (x, y, hitR) =>
    diffs.every((d) => dist(x, y, d.x, d.y) >= hitR + d.hitR);

  for (const host of hosts) {
    if (diffs.length >= diffCount) break;
    if (usedHosts.has(host.id)) continue;
    // Walk the type bag from the current position, first feasible type wins.
    for (let step = 0; step < bag.length; step++) {
      const type = bag[(bagPos + step) % bag.length];
      const applied = applyDiff(rng, theme, left, right, rightById, host, type, floor, centreClear, diffs.length + 1);
      if (applied) {
        diffs.push(applied);
        usedHosts.add(host.id);
        bagPos = (bagPos + step + 1) % bag.length;
        break;
      }
    }
  }
  if (diffs.length < diffCount && !force) return null;
  // Re-sort right by y so layering stays painter-correct after moves/additions.
  right.sort((a, b) => a.y - b.y);
  right.forEach((o, i) => { o.layer = i; });
  return { right, diffs };
}

function applyDiff(rng, theme, left, right, rightById, host, type, floor, centreClear, n) {
  const target = rightById[host.id];
  if (!target) return null;
  const hitR = hitRFor(host.r, floor);
  const id = 'd' + n;
  const name = kindName(host.kind);

  if (type === 'mirror') {
    if (!KIND_BY_ID[host.kind].asym) return null;
    if (!centreClear(host.x, host.y, hitR)) return null;
    target.flip = !target.flip;
    return { id, type, objId: host.id, x: host.x, y: host.y, hitR, label: 'the ' + name + ' flipped around' };
  }
  if (type === 'pattern') {
    if (host.r < 20) return null;
    if (!centreClear(host.x, host.y, hitR)) return null;
    const options = PATTERN_TRANSITIONS[host.pattern] || [];
    if (!options.length) return null;
    target.pattern = rng.pick(options);
    return { id, type, objId: host.id, x: host.x, y: host.y, hitR, label: 'the ' + name + ' pattern changed' };
  }
  if (type === 'color') {
    if (!centreClear(host.x, host.y, hitR)) return null;
    const newColor = fairReplacementColor(rng, theme, host.color);
    if (rgbDist(newColor, host.color) < 90 || !cvdSafePair(newColor, host.color)) return null;
    target.color = newColor;
    return {
      id, type, objId: host.id, x: host.x, y: host.y, hitR,
      label: 'the ' + colorName(host.color) + ' ' + name + ' turned ' + colorName(newColor),
    };
  }
  if (type === 'missing') {
    if (!centreClear(host.x, host.y, hitR)) return null;
    const idx = right.findIndex((o) => o.id === host.id);
    if (idx >= 0) right.splice(idx, 1);
    delete rightById[host.id];
    return { id, type, objId: host.id, x: host.x, y: host.y, hitR, label: 'a ' + name + ' vanished' };
  }
  if (type === 'size') {
    if (!centreClear(host.x, host.y, hitR)) return null;
    const growR = Math.round(host.r * 1.42);
    const canGrow = host.x - growR >= 8 && host.x + growR <= PANEL_W - 8 &&
      host.y - growR >= 8 && host.y + growR <= PANEL_H - 8;
    const grow = canGrow && rng.chance(0.55);
    target.r = grow
      ? Math.max(growR, Math.ceil(host.r * 1.38))
      : Math.max(8, Math.min(Math.round(host.r * 0.62), Math.floor(host.r * 0.68)));
    return {
      id, type, objId: host.id, x: host.x, y: host.y, hitR,
      label: 'the ' + name + (grow ? ' grew bigger' : ' shrank smaller'),
    };
  }
  if (type === 'shape') {
    if (!centreClear(host.x, host.y, hitR)) return null;
    const others = theme.kinds.filter((k) => k !== host.kind && KIND_BY_ID[k]);
    if (!others.length) return null;
    target.kind = rng.pick(others);
    return {
      id, type, objId: host.id, x: host.x, y: host.y, hitR,
      label: 'the ' + name + ' became a ' + kindName(target.kind),
    };
  }
  if (type === 'moved') {
    for (let attempt = 0; attempt < 60; attempt++) {
      const angle = rng.next() * Math.PI * 2;
      const d = 38 + rng.next() * 26;
      const nx = Math.round(host.x + Math.cos(angle) * d);
      const ny = Math.round(host.y + Math.sin(angle) * d);
      if (nx < Math.max(40, host.r + 6) || nx > Math.min(760, PANEL_W - host.r - 6)) continue;
      if (ny < Math.max(40, host.r + 6) || ny > Math.min(560, PANEL_H - host.r - 6)) continue;
      const clearOfObjects = left.every(
        (o) => o.id === host.id || dist(nx, ny, o.x, o.y) >= Math.max(20, (host.r + o.r) * 0.72)
      );
      if (!clearOfObjects) continue;
      const mx = Math.round((host.x + nx) / 2);
      const my = Math.round((host.y + ny) / 2);
      const moveHitR = clamp(Math.round(d / 2 + host.r * 0.9), floor, 58);
      if (!centreClear(mx, my, moveHitR)) continue;
      target.x = nx;
      target.y = ny;
      return { id, type, objId: host.id, x: mx, y: my, hitR: moveHitR, label: 'the ' + name + ' shifted position' };
    }
    return null;
  }
  if (type === 'count') {
    const satKind = rng.pick(theme.kinds.filter((k) => KIND_BY_ID[k]));
    const satR = rng.int(13, 20);
    const satHitR = hitRFor(satR, floor);
    for (let attempt = 0; attempt < 240; attempt++) {
      let x, y;
      if (attempt < 140) {
        const angle = rng.next() * Math.PI * 2;
        const d = 95 + rng.next() * 190;
        x = Math.round(host.x + Math.cos(angle) * d);
        y = Math.round(host.y + Math.sin(angle) * d);
      } else {
        x = Math.round(55 + rng.next() * 690);
        y = Math.round(70 + rng.next() * 475);
      }
      if (x < Math.max(55, satR + 8) || x > Math.min(745, PANEL_W - satR - 8)) continue;
      if (y < Math.max(60, satR + 8) || y > Math.min(545, PANEL_H - satR - 8)) continue;
      const clearOfObjects = right.every((o) => dist(x, y, o.x, o.y) >= satR + o.r + 10) &&
        left.every((o) => dist(x, y, o.x, o.y) >= satR + o.r + 10);
      if (!clearOfObjects) continue;
      if (!centreClear(x, y, satHitR)) continue;
      const color = backdropSafeColor(rng, theme);
      const sat = {
        id: 'sat-' + id,
        kind: satKind,
        x, y, r: satR,
        color,
        color2: farColor(rng, theme.colors, color, 70),
        pattern: 'plain',
        flip: rng.chance(0.5),
        rot: (rng.next() * 2 - 1) * 0.08,
        layer: right.length,
      };
      right.push(sat);
      rightById[sat.id] = sat;
      return {
        id, type, objId: sat.id, x, y, hitR: satHitR,
        label: 'an extra ' + kindName(satKind) + ' appeared',
      };
    }
    return null;
  }
  return null;
}

export function sceneStats(scene) {
  return {
    objects: scene.left.length,
    diffs: scene.diffs.length,
    types: scene.diffs.map((d) => d.type),
  };
}

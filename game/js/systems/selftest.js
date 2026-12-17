// Pure-logic self tests for data + systems (node-safe, no DOM).
import { makeRng, hashSeed } from './rng.js';
import { rgbDist, contrastVs } from './color.js';
import { simMinDist, cvdSafePair, simulateCvd } from './cvd.js';
import { generateScene, sceneStats, ALLOWED_PATTERN_TRANSITIONS } from './scene.js';
import { findPoints, clearBonus, starsFor, rankFor } from './scoring.js';
import { defaultSave, loadSave } from './save.js';
import { dailySeed, dailyThemeId, dailyParams } from './daily.js';
import { THEMES, THEME_BY_ID } from '../data/themes.js';
import { STAGES } from '../data/stages.js';
import { KINDS, KIND_BY_ID } from '../data/kinds.js';
import { ACHIEVEMENTS } from '../data/achievements.js';
import { STAMP_CATALOG } from '../data/stamps.js';
import { RANKS } from '../data/album.js';

export function runSelfTests() {
  const tests = [];
  const add = (name, ok, detail) => tests.push({ name, ok: !!ok, detail: String(detail) });

  // RNG
  const r1 = makeRng('postcard');
  const r2 = makeRng('postcard');
  const seq1 = [r1.next(), r1.next(), r1.next()];
  const seq2 = [r2.next(), r2.next(), r2.next()];
  add('rng determinism', seq1.every((v, i) => v === seq2[i]), seq1.map((v) => v.toFixed(4)).join(','));
  add('rng hash differs by seed', hashSeed('a') !== hashSeed('b'), 'hashSeed a!=b');
  const r3 = makeRng(42);
  let inRange = true;
  for (let i = 0; i < 200; i++) {
    const v = r3.int(3, 7);
    if (v < 3 || v > 7) inRange = false;
    const f = r3.next();
    if (f < 0 || f >= 1) inRange = false;
  }
  add('rng ranges', inRange, 'int/next within bounds over 200 draws');
  const shuffled = makeRng('s').shuffle([1, 2, 3, 4, 5, 6, 7, 8]);
  add('rng shuffle is a permutation', shuffled.slice().sort((a, b) => a - b).join() === '1,2,3,4,5,6,7,8', shuffled.join(','));

  // CVD known pairs
  add('cvd red/green trap is unsafe', !cvdSafePair('#d32f2f', '#388e3c'),
    'simMin=' + simMinDist('#d32f2f', '#388e3c').toFixed(1));
  add('cvd blue/yellow is safe', cvdSafePair('#1565c0', '#fdd835'),
    'simMin=' + simMinDist('#1565c0', '#fdd835').toFixed(1));
  const grey = simulateCvd({ r: 128, g: 128, b: 128 }, 'deutan');
  add('cvd grey stays grey', Math.abs(grey.r - grey.g) <= 2 && Math.abs(grey.g - grey.b) <= 2,
    JSON.stringify(grey));

  // Data counts and cross-references
  add('data themes = 18', THEMES.length === 18, THEMES.length);
  add('data stages = 16', STAGES.length === 16, STAGES.length);
  add('data kinds = 40', KINDS.length === 40, KINDS.length);
  add('data achievements = 16', ACHIEVEMENTS.length === 16, ACHIEVEMENTS.length);
  add('data stamps = 18', STAMP_CATALOG.length === 18, STAMP_CATALOG.length);
  add('theme kinds all exist', THEMES.every((t) => t.kinds.every((k) => KIND_BY_ID[k])),
    'every theme kind resolves in KIND_BY_ID');
  add('stage themeIds exist', STAGES.every((s) => THEME_BY_ID[s.themeId]), 'all stage themes resolve');
  add('themes have 8+ colours and 12+ kinds',
    THEMES.every((t) => t.colors.length >= 8 && t.kinds.length >= 12),
    'min colours=' + Math.min(...THEMES.map((t) => t.colors.length)));

  // Scene determinism
  const sA = generateScene({ themeId: STAGES[0].themeId, seed: 'fixed-1', diffCount: 5, density: 24 });
  const sB = generateScene({ themeId: STAGES[0].themeId, seed: 'fixed-1', diffCount: 5, density: 24 });
  add('scene determinism', JSON.stringify(sA.diffs) === JSON.stringify(sB.diffs) &&
    JSON.stringify(sA.left) === JSON.stringify(sB.left), 'same seed, same scene');
  const stats = sceneStats(sA);
  add('sceneStats shape', stats.objects === sA.left.length && stats.diffs === 5 && stats.types.length === 5,
    JSON.stringify(stats));

  // Full sweep: every stage x 6 seeds
  const fail = {
    count: 0, overlap: 0, inside: 0, consistency: 0, color: 0, size: 0,
    moved: 0, pattern: 0, mirror: 0, countContrast: 0, shape: 0, types: 0,
  };
  const seenTypes = new Set();
  let scenes = 0;
  let colorDiffs = 0;
  let countDiffs = 0;
  for (const stage of STAGES) {
    for (let k = 0; k < 6; k++) {
      const scene = generateScene({
        themeId: stage.themeId,
        seed: 'selftest-' + stage.id + '-' + k,
        diffCount: stage.diffs,
        density: stage.density,
      });
      scenes++;
      if (scene.diffs.length !== stage.diffs) fail.count++;
      const leftById = {};
      scene.left.forEach((o) => { leftById[o.id] = o; });
      const rightById = {};
      scene.right.forEach((o) => { rightById[o.id] = o; });
      let missing = 0;
      let added = 0;
      for (const d of scene.diffs) {
        seenTypes.add(d.type);
        if (d.x < 25 || d.x > 775 || d.y < 25 || d.y > 575) fail.inside++;
        if (d.hitR < 30 || d.hitR > 58) fail.inside++;
        const L = leftById[d.objId];
        const R = rightById[d.objId];
        if (d.type === 'missing') {
          missing++;
          if (!L || R) fail.consistency++;
        } else if (d.type === 'count') {
          added++;
          countDiffs++;
          if (L || !R) fail.consistency++;
          if (R) {
            const theme = THEME_BY_ID[scene.themeId];
            const okContrast = contrastVs(R.color, theme.palette.sky) >= 90 &&
              contrastVs(R.color, theme.palette.ground) >= 90;
            const okSim = simMinDist(R.color, theme.palette.sky) >= 60 &&
              simMinDist(R.color, theme.palette.ground) >= 60;
            if (!okContrast || !okSim) fail.countContrast++;
          }
        } else {
          if (!L || !R) { fail.consistency++; continue; }
          if (d.type === 'color') {
            colorDiffs++;
            if (rgbDist(L.color, R.color) < 90 || simMinDist(L.color, R.color) < 60) fail.color++;
          }
          if (d.type === 'size') {
            const ratio = R.r / L.r;
            if (!(ratio >= 1.35 || ratio <= 0.7)) fail.size++;
          }
          if (d.type === 'moved') {
            if (Math.hypot(R.x - L.x, R.y - L.y) < 34) fail.moved++;
          }
          if (d.type === 'pattern') {
            const allowed = ALLOWED_PATTERN_TRANSITIONS[L.pattern] || [];
            if (!allowed.includes(R.pattern)) fail.pattern++;
          }
          if (d.type === 'mirror') {
            if (!KIND_BY_ID[L.kind].asym || L.flip === R.flip) fail.mirror++;
          }
          if (d.type === 'shape') {
            if (L.kind === R.kind) fail.shape++;
          }
        }
      }
      if (scene.right.length !== scene.left.length - missing + added) fail.consistency++;
      for (let i = 0; i < scene.diffs.length; i++) {
        for (let j = i + 1; j < scene.diffs.length; j++) {
          const a = scene.diffs[i];
          const b = scene.diffs[j];
          if (Math.hypot(a.x - b.x, a.y - b.y) < a.hitR + b.hitR - 0.001) fail.overlap++;
        }
      }
    }
  }
  add('exact diffCount every stage x6 seeds', fail.count === 0, scenes + ' scenes, failures=' + fail.count);
  add('hit discs pairwise non-overlapping', fail.overlap === 0, 'failures=' + fail.overlap);
  add('diffs inside panel, hitR 30..58', fail.inside === 0, 'failures=' + fail.inside);
  add('left/right counts consistent (missing/count)', fail.consistency === 0, 'failures=' + fail.consistency);
  add('colour diffs RGB>=90 and simMin>=60', fail.color === 0 && colorDiffs > 0,
    colorDiffs + ' colour diffs, failures=' + fail.color);
  add('size ratio >=1.35 or <=0.7', fail.size === 0, 'failures=' + fail.size);
  add('moved displacement >=34', fail.moved === 0, 'failures=' + fail.moved);
  add('pattern transitions allowed only', fail.pattern === 0, 'failures=' + fail.pattern);
  add('mirror hosts asymmetric and flip toggles', fail.mirror === 0, 'failures=' + fail.mirror);
  add('count satellite contrast/simMin vs sky+ground', fail.countContrast === 0 && countDiffs > 0,
    countDiffs + ' count diffs, failures=' + fail.countContrast);
  add('shape diffs change kind', fail.shape === 0, 'failures=' + fail.shape);
  add('all 8 diff types appear in sweep', seenTypes.size === 8, [...seenTypes].sort().join(','));

  // Scoring / stars / rank
  add('findPoints monotonic in combo',
    findPoints(0, 0.5) < findPoints(1, 0.5) && findPoints(1, 0.5) < findPoints(4, 0.5),
    [findPoints(0, 0.5), findPoints(1, 0.5), findPoints(4, 0.5)].join('<'));
  add('findPoints rewards time left', findPoints(0, 1) > findPoints(0, 0),
    findPoints(0, 0) + ' -> ' + findPoints(0, 1));
  add('clearBonus positive and time-sensitive',
    clearBonus(30, 0, 0) > clearBonus(5, 0, 0) && clearBonus(0, 5, 2) > 0,
    clearBonus(30, 0, 0) + ' vs ' + clearBonus(5, 0, 0));
  const starCases = [
    starsFor({ mistakes: 0, timeLeftFrac: 0.6, hintsUsed: 0 }),
    starsFor({ mistakes: 1, timeLeftFrac: 0.3, hintsUsed: 1 }),
    starsFor({ mistakes: 4, timeLeftFrac: 0.05, hintsUsed: 2 }),
  ];
  add('stars bounds 1..3, perfect=3, rough=1',
    starCases.every((s) => s >= 1 && s <= 3) && starCases[0] === 3 && starCases[2] === 1,
    starCases.join(','));
  add('rankFor picks highest reached rank',
    rankFor(0, RANKS) === RANKS[0].title &&
    rankFor(RANKS[RANKS.length - 1].minScore + 1, RANKS) === RANKS[RANKS.length - 1].title,
    rankFor(0, RANKS) + ' .. ' + rankFor(99999999, RANKS));

  // Save + daily
  const d = defaultSave();
  add('save default shape',
    d.unlocked === 1 && d.totalScore === 0 && Array.isArray(d.album) &&
    d.settings.muted === false && d.settings.zoom === true && typeof d.stars === 'object',
    JSON.stringify(Object.keys(d)));
  const loaded = loadSave();
  add('loadSave node-safe', loaded && typeof loaded.unlocked === 'number', 'unlocked=' + loaded.unlocked);
  const params = dailyParams(new Date(2026, 11, 17));
  add('daily seed/theme/params',
    dailySeed(new Date(2026, 11, 17)) === 'daily-2026-12-17' &&
    !!THEME_BY_ID[dailyThemeId(new Date(2026, 11, 17))] &&
    params.diffCount === 6 && params.density === 26 && params.timeSec === 75 && params.hints === 2,
    JSON.stringify(params));

  return tests;
}

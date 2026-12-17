// Live title demo: a twin postcard pair on the bureau wall, rings appearing in a loop.
import { THEME_BY_ID } from '../data/themes.js';
import { generateScene } from '../systems/scene.js';
import { drawPanel } from './panel.js';

let cached = null;
function demoScene() {
  if (!cached) {
    const themeId = THEME_BY_ID['rose-garden'] ? 'rose-garden' : Object.keys(THEME_BY_ID)[0];
    cached = generateScene({ themeId, seed: 'title-demo-pair', diffCount: 6, density: 22 });
  }
  return cached;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawCard(ctx, scene, side, x, y, w, found, t, tilt) {
  const h = w * 0.75;
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.rotate(tilt);
  ctx.translate(-w / 2, -h / 2);
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 34;
  ctx.shadowOffsetY = 14;
  roundRect(ctx, -14, -14, w + 28, h + 28, 14);
  ctx.fillStyle = '#fff6df';
  ctx.fill();
  ctx.shadowColor = 'transparent';
  // Airmail stripe along the top edge.
  ctx.save();
  roundRect(ctx, -14, -14, w + 28, h + 28, 14);
  ctx.clip();
  for (let i = 0; i < 26; i++) {
    ctx.fillStyle = i % 2 ? '#2f6f9f' : '#c8433c';
    ctx.save();
    ctx.translate(-20 + i * ((w + 60) / 24), -14);
    ctx.rotate(0.6);
    ctx.fillRect(0, -8, 13, 26);
    ctx.restore();
  }
  ctx.restore();
  ctx.save();
  roundRect(ctx, 0, 0, w, h, 8);
  ctx.clip();
  ctx.scale(w / 800, h / 600);
  drawPanel(ctx, scene, side, { found, hintDiffId: null, hintUntil: 0, wrongMarks: [], hover: null }, t);
  ctx.restore();
  ctx.restore();
}

export function drawTitleScene(ctx, w, h, t = 0) {
  const scene = demoScene();
  // Bureau wall.
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#17505f'); g.addColorStop(0.62, '#0f3a47'); g.addColorStop(1, '#0a2a34');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  ctx.save();
  ctx.globalAlpha = 0.14; ctx.fillStyle = '#fff6df';
  for (let x = 24; x < w; x += 88) ctx.fillRect(x, 0, 30, h * 0.8);
  ctx.restore();
  // Hanging lamps.
  for (const lx of [w * 0.16, w * 0.84]) {
    ctx.save();
    ctx.strokeStyle = 'rgba(10,25,32,0.85)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx, 64); ctx.stroke();
    const glow = ctx.createRadialGradient(lx, 96, 6, lx, 96, 150);
    glow.addColorStop(0, 'rgba(255,224,138,0.55)'); glow.addColorStop(1, 'rgba(255,224,138,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(lx, 96, 150, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c99a3c';
    ctx.beginPath(); ctx.moveTo(lx - 42, 96); ctx.lineTo(lx, 56); ctx.lineTo(lx + 42, 96); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath(); ctx.arc(lx, 98, 15, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  // Shelf of parcels along the bottom.
  ctx.save();
  ctx.fillStyle = '#6d4a26'; ctx.fillRect(0, h - 74, w, 14);
  const parcelColors = ['#d9b878', '#c9a45c', '#e3c98f', '#b98d4f'];
  let px = 18;
  for (let i = 0; px < w - 60; i++) {
    const pw = 66 + ((i * 53) % 52), ph = 34 + ((i * 37) % 26);
    ctx.fillStyle = parcelColors[i % parcelColors.length];
    ctx.fillRect(px, h - 74 - ph, pw, ph);
    ctx.strokeStyle = 'rgba(90,55,25,0.7)'; ctx.lineWidth = 2.5;
    ctx.strokeRect(px, h - 74 - ph, pw, ph);
    ctx.beginPath();
    ctx.moveTo(px + pw / 2, h - 74 - ph); ctx.lineTo(px + pw / 2, h - 74);
    ctx.moveTo(px, h - 74 - ph / 2); ctx.lineTo(px + pw, h - 74 - ph / 2);
    ctx.stroke();
    ctx.fillStyle = '#fff6df';
    ctx.fillRect(px + 8, h - 66 - ph, 30, 16);
    px += pw + 16;
  }
  ctx.restore();
  // The twin pair, rings appearing one by one in a loop.
  const cycle = 9800;
  const u = (t % cycle) / cycle;
  const reveal = Math.min(scene.diffs.length, Math.floor(u * (scene.diffs.length + 2.2)));
  const found = new Set(scene.diffs.slice(0, reveal).map((d) => d.id));
  const cardW = Math.min(w * 0.4, 600);
  const cardH = cardW * 0.75;
  const cy = Math.max(70, (h - cardH) / 2 - 26);
  const bob = Math.sin(t / 1400) * 5;
  drawCard(ctx, scene, 'left', w * 0.035, cy + bob, cardW, found, t, -0.018);
  drawCard(ctx, scene, 'right', w * 0.965 - cardW, cy - bob, cardW, found, t, 0.018);
  // Sparkles once the pair is fully ringed.
  if (reveal >= scene.diffs.length) {
    ctx.save();
    for (let i = 0; i < 22; i++) {
      const sx = w * (0.06 + ((i * 197) % 880) / 1000);
      const sy = cy + ((i * 131) % Math.max(60, cardH));
      const tw = 0.5 + 0.5 * Math.sin(t / 240 + i * 1.7);
      ctx.globalAlpha = 0.35 + tw * 0.6;
      ctx.fillStyle = '#ffe9a8';
      const r = 4 + tw * 6;
      ctx.beginPath();
      ctx.moveTo(sx, sy - r); ctx.lineTo(sx + r * 0.28, sy - r * 0.28);
      ctx.lineTo(sx + r, sy); ctx.lineTo(sx + r * 0.28, sy + r * 0.28);
      ctx.lineTo(sx, sy + r); ctx.lineTo(sx - r * 0.28, sy + r * 0.28);
      ctx.lineTo(sx - r, sy); ctx.lineTo(sx - r * 0.28, sy - r * 0.28);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
}

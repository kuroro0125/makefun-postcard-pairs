// Sprite dispatcher: shadow, flip/rotation, body, pattern overlay, ink outline.
import { SHAPES_A } from './shapes-a.js';
import { SHAPES_B } from './shapes-b.js';
import { SHAPES_C } from './shapes-c.js';
import { SHAPES_D } from './shapes-d.js';
import { SHAPES_E } from './shapes-e.js';

export const SHAPES = { ...SHAPES_A, ...SHAPES_B, ...SHAPES_C, ...SHAPES_D, ...SHAPES_E };

function patternOverlay(ctx, obj) {
  if (!obj.pattern || obj.pattern === 'plain') return;
  const r = obj.r;
  ctx.save();
  ctx.beginPath(); ctx.arc(0, 0, r * 0.92, 0, Math.PI * 2); ctx.clip();
  ctx.globalAlpha = 0.55; ctx.fillStyle = obj.color2; ctx.strokeStyle = obj.color2;
  if (obj.pattern === 'stripes') {
    for (let x = -r; x < r; x += r * 0.34) ctx.fillRect(x, -r, r * 0.17, r * 2);
  } else if (obj.pattern === 'dots') {
    for (let y = -r * 0.75; y <= r * 0.75; y += r * 0.42)
      for (let x = -r * 0.75; x <= r * 0.75; x += r * 0.42) {
        ctx.beginPath(); ctx.arc(x, y, r * 0.11, 0, Math.PI * 2); ctx.fill();
      }
  } else if (obj.pattern === 'checker') {
    const s = r * 0.36;
    for (let i = -3; i < 3; i++) for (let j = -3; j < 3; j++)
      if ((i + j) % 2 === 0) ctx.fillRect(i * s, j * s, s, s);
  } else if (obj.pattern === 'cross') {
    ctx.lineWidth = r * 0.16;
    for (let k = -2; k <= 2; k++) {
      ctx.beginPath(); ctx.moveTo(-r, k * r * 0.44 - r * 0.22); ctx.lineTo(r, k * r * 0.44 + r * 0.22); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-r, k * r * 0.44 + r * 0.22); ctx.lineTo(r, k * r * 0.44 - r * 0.22); ctx.stroke();
    }
  } else if (obj.pattern === 'speckle') {
    let s = 1234567;
    const rnd = () => { s = Math.imul(s ^ (s >>> 15), 2246822519); s ^= s >>> 13; return ((s >>> 0) % 10000) / 10000; };
    for (let i = 0; i < 42; i++) {
      ctx.beginPath(); ctx.arc((rnd() * 2 - 1) * r * 0.88, (rnd() * 2 - 1) * r * 0.88, r * 0.045, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}

export function drawObject(ctx, obj, t = 0) {
  const fn = SHAPES[obj.kind];
  ctx.save();
  // Soft ground shadow (not flipped with the sprite).
  ctx.save();
  ctx.globalAlpha = 0.2; ctx.fillStyle = '#10222c';
  ctx.beginPath(); ctx.ellipse(obj.x, obj.y + obj.r * 0.98, obj.r * 0.85, obj.r * 0.2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.translate(obj.x, obj.y);
  if (obj.flip) ctx.scale(-1, 1);
  if (obj.rot) ctx.rotate(obj.rot);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (fn) fn(ctx, obj, t);
  else {
    ctx.beginPath(); ctx.arc(0, 0, obj.r, 0, Math.PI * 2);
    ctx.fillStyle = obj.color; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = '#22333d'; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, obj.r * 0.45, 0, Math.PI * 2);
    ctx.fillStyle = obj.color2; ctx.fill(); ctx.stroke();
  }
  patternOverlay(ctx, obj);
  ctx.restore();
}

// Panel renderer: backdrop, sorted objects, found rings on both postcards, hints, wrong marks.
import { THEME_BY_ID } from '../data/themes.js';
import { drawBackground } from './backgrounds.js';
import { drawObject } from './shapes.js';

function foundRing(ctx, diff, t) {
  const r = diff.hitR * 0.82;
  const pulse = 1 + Math.sin(t / 280) * 0.03;
  ctx.save();
  ctx.translate(diff.x, diff.y);
  ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(255,250,240,0.95)';
  ctx.beginPath(); ctx.arc(0, 0, r * pulse, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 4.5; ctx.strokeStyle = '#e8a91c';
  ctx.beginPath(); ctx.arc(0, 0, r * pulse, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([5, 7]); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(200,67,60,0.85)';
  ctx.beginPath(); ctx.arc(0, 0, r * 0.86 * pulse, t / 900, t / 900 + Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  // Check badge at upper right of the ring.
  const bx = r * 0.72, by = -r * 0.72;
  ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2);
  ctx.fillStyle = '#2e9e7b'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = '#fffaf0'; ctx.stroke();
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(bx - 6, by); ctx.lineTo(bx - 1.5, by + 5); ctx.lineTo(bx + 7, by - 5); ctx.stroke();
  ctx.restore();
}

// Missed difference revealed after a fail: pulsing red ring + "!" badge,
// drawn identically on both panels so the pair can be compared at leisure.
function revealRing(ctx, diff, t) {
  const r = diff.hitR * 0.82;
  const pulse = 1 + Math.sin(t / 240) * 0.07;
  ctx.save();
  ctx.translate(diff.x, diff.y);
  ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,250,240,0.95)';
  ctx.beginPath(); ctx.arc(0, 0, r * pulse, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 5; ctx.strokeStyle = '#c8433c';
  ctx.beginPath(); ctx.arc(0, 0, r * pulse, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([6, 7]); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(23,49,61,0.8)';
  ctx.beginPath(); ctx.arc(0, 0, r * 0.84 * pulse, -t / 700, -t / 700 + Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  const bx = r * 0.72, by = -r * 0.72;
  ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2);
  ctx.fillStyle = '#c8433c'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = '#fffaf0'; ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 17px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('!', bx, by + 1);
  ctx.restore();
}

function hintRing(ctx, diff, t) {
  const phase = (t % 800) / 800;
  ctx.save();
  ctx.translate(diff.x, diff.y);
  for (let i = 0; i < 2; i++) {
    const p = (phase + i * 0.5) % 1;
    ctx.globalAlpha = 0.9 * (1 - p);
    ctx.lineWidth = 5 - p * 3; ctx.strokeStyle = '#c8433c';
    ctx.beginPath(); ctx.arc(0, 0, diff.hitR * (0.55 + p * 0.75), 0, Math.PI * 2); ctx.stroke();
  }
  ctx.globalAlpha = 0.95; ctx.lineWidth = 3.5; ctx.strokeStyle = '#c8433c';
  ctx.setLineDash([8, 6]);
  ctx.beginPath(); ctx.arc(0, 0, diff.hitR * 0.82, -t / 500, -t / 500 + Math.PI * 2); ctx.stroke();
  ctx.restore();
}

function wrongMark(ctx, mark, now) {
  const remain = mark.until - now;
  if (remain <= 0) return;
  const a = Math.min(1, remain / 450);
  const s = 15 + (1 - a) * 4;
  ctx.save();
  ctx.translate(mark.x, mark.y);
  ctx.globalAlpha = a;
  ctx.beginPath(); ctx.arc(0, 0, s + 8, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(200,67,60,0.16)'; ctx.fill();
  ctx.strokeStyle = '#c8433c'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-s, -s); ctx.lineTo(s, s);
  ctx.moveTo(s, -s); ctx.lineTo(-s, s);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,250,240,0.9)'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-s, -s); ctx.lineTo(s, s);
  ctx.moveTo(s, -s); ctx.lineTo(-s, s);
  ctx.stroke();
  ctx.restore();
}

function postmark(ctx, theme, side) {
  // Compact corner postmark; the wavy cancellation lines stay short and
  // high in the corner, clear of the header name/subtitle above the panel.
  ctx.save();
  ctx.translate(730, 58); ctx.rotate(-0.14);
  ctx.globalAlpha = 0.78;
  ctx.strokeStyle = 'rgba(47,111,159,0.85)'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(0, 0, 38, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, 0, 31, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = 'rgba(47,111,159,0.9)';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '800 10.5px "Trebuchet MS", sans-serif';
  ctx.fillText('TWIN POST', 0, -11);
  ctx.font = '700 9px "Trebuchet MS", sans-serif';
  ctx.fillText(side === 'left' ? 'ORIGINAL' : 'COPY No.2', 0, 1);
  ctx.fillText((theme.name || '').toUpperCase().slice(0, 14), 0, 13);
  // Short wavy cancellation lines trailing left from the ring.
  ctx.strokeStyle = 'rgba(47,111,159,0.45)'; ctx.lineWidth = 2.2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    for (let x = -102; x <= -40; x += 6) {
      const y = -11 + i * 11 + Math.sin(x / 10) * 3;
      if (x === -102) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
}

export function drawPanel(ctx, scene, side, state, t = 0) {
  const theme = THEME_BY_ID[scene.themeId];
  const objects = (side === 'left' ? scene.left : scene.right).slice()
    .sort((a, b) => (a.layer - b.layer) || (a.y - b.y));
  drawBackground(ctx, theme, 800, 600, t);
  for (const obj of objects) drawObject(ctx, obj, t);
  const now = performance.now();
  // Found rings appear at the same spot on BOTH postcards.
  for (const diff of scene.diffs) {
    if (state.found && state.found.has(diff.id)) foundRing(ctx, diff, t);
  }
  // Fail reveal: missed differences pulse on both postcards.
  if (state.revealDiffIds && state.revealDiffIds.size) {
    for (const diff of scene.diffs) {
      if (state.revealDiffIds.has(diff.id)
        && !(state.found && state.found.has(diff.id))) revealRing(ctx, diff, t);
    }
  }
  if (state.hintDiffId && state.hintUntil > now) {
    const diff = scene.diffs.find((d) => d.id === state.hintDiffId);
    if (diff && !(state.found && state.found.has(diff.id))) hintRing(ctx, diff, t);
    else if (diff) foundRing(ctx, diff, t);
  }
  for (const mark of state.wrongMarks || []) wrongMark(ctx, mark, now);
  if (state.hover) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255,250,240,0.9)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(state.hover.x, state.hover.y, 26, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(23,49,61,0.65)'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(state.hover.x, state.hover.y, 26, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(state.hover.x - 34, state.hover.y); ctx.lineTo(state.hover.x - 20, state.hover.y);
    ctx.moveTo(state.hover.x + 20, state.hover.y); ctx.lineTo(state.hover.x + 34, state.hover.y);
    ctx.moveTo(state.hover.x, state.hover.y - 34); ctx.lineTo(state.hover.x, state.hover.y - 20);
    ctx.moveTo(state.hover.x, state.hover.y + 20); ctx.lineTo(state.hover.x, state.hover.y + 34);
    ctx.stroke();
    ctx.restore();
  }
  postmark(ctx, theme, side);
  // Inner frame shadow.
  ctx.save();
  ctx.strokeStyle = 'rgba(16,34,44,0.35)'; ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 794, 594);
  ctx.strokeStyle = 'rgba(255,250,240,0.35)'; ctx.lineWidth = 2;
  ctx.strokeRect(8, 8, 784, 584);
  ctx.restore();
}

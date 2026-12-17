// Background dispatcher: routes each theme backdrop kind to part A or B.
import { drawBackground as drawA } from './backgrounds-a.js';
import { drawBackground as drawB } from './backgrounds-b.js';

export function drawBackground(ctx, theme, w, h, t = 0) {
  if (drawA(ctx, theme, w, h, t)) return true;
  if (drawB(ctx, theme, w, h, t)) return true;
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, theme.palette.sky); g.addColorStop(1, theme.palette.ground);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  return true;
}

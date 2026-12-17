// Painted backdrops part B: night, room, festival, garden, harbor and mountain.
function lcg(seedStr) {
  let s = 2166136261;
  for (let i = 0; i < seedStr.length; i++) { s ^= seedStr.charCodeAt(i); s = Math.imul(s, 16777619); }
  return () => { s = Math.imul(s ^ (s >>> 15), 2246822519); s ^= s >>> 13; return ((s >>> 0) % 100000) / 100000; };
}
function skyGrad(ctx, theme, w, h, groundY) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, theme.palette.sky); g.addColorStop(Math.max(0.05, groundY / h), theme.palette.sky2);
  g.addColorStop(1, theme.palette.ground2);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
}
function groundGrad(ctx, theme, w, h, y) {
  const g = ctx.createLinearGradient(0, y, 0, h);
  g.addColorStop(0, theme.palette.ground); g.addColorStop(1, theme.palette.ground2);
  ctx.fillStyle = g; ctx.fillRect(0, y, w, h - y);
}
function ridge(ctx, w, baseY, amp, color, rnd, alpha) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(0, baseY);
  const steps = 6;
  for (let i = 1; i <= steps; i++) {
    const x = (w / steps) * i;
    ctx.lineTo(x - w / steps / 2, baseY - amp * (0.5 + rnd() * 0.9));
    ctx.lineTo(x, baseY - amp * rnd() * 0.35);
  }
  ctx.lineTo(w, 620); ctx.lineTo(0, 620); ctx.closePath(); ctx.fill(); ctx.restore();
}
function texture(ctx, w, h, rnd, n, color, alpha, y0) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const x = rnd() * w, y = y0 + rnd() * (h - y0), len = 14 + rnd() * 30;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + len / 2, y - 4 + rnd() * 8, x + len, y); ctx.stroke();
  }
  ctx.restore();
}
function vignette(ctx, w, h) {
  const g = ctx.createRadialGradient(w / 2, h / 2, h * 0.42, w / 2, h / 2, h * 0.95);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,25,35,0.22)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
}
function stars(ctx, w, rnd, n, maxY) {
  ctx.save(); ctx.fillStyle = '#ffffff';
  for (let i = 0; i < n; i++) {
    ctx.globalAlpha = 0.35 + rnd() * 0.65;
    const x = rnd() * w, y = rnd() * maxY, r = 1 + rnd() * 2;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    if (rnd() > 0.82) { ctx.fillRect(x - r * 3, y - 0.7, r * 6, 1.4); ctx.fillRect(x - 0.7, y - r * 3, 1.4, r * 6); }
  }
  ctx.restore();
}
function moon(ctx, x, y, r) {
  ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#ffeeb8';
  ctx.beginPath(); ctx.arc(x, y, r * 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1; ctx.fillStyle = '#ffedb0';
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(190,160,90,0.5)';
  for (const [dx, dy, cr] of [[-10, -6, 6], [9, 8, 8], [13, -13, 4]]) {
    ctx.beginPath(); ctx.arc(x + dx, y + dy, cr, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
function bunting(ctx, w, y0, sag, colors, rnd) {
  ctx.save(); ctx.strokeStyle = 'rgba(30,30,40,0.65)'; ctx.lineWidth = 2.5;
  for (let row = 0; row < 2; row++) {
    const y = y0 + row * 64;
    ctx.beginPath(); ctx.moveTo(-10, y);
    ctx.quadraticCurveTo(w / 2, y + sag * 2, w + 10, y - 8); ctx.stroke();
    for (let i = 0; i < 15; i++) {
      const u = (i + 0.5) / 15;
      const x = -10 + (w + 20) * u;
      const yy = (1 - u) * (1 - u) * y + 2 * (1 - u) * u * (y + sag * 2) + u * u * (y - 8);
      ctx.fillStyle = colors[Math.floor(rnd() * colors.length)];
      ctx.beginPath(); ctx.moveTo(x - 15, yy); ctx.lineTo(x + 15, yy); ctx.lineTo(x, yy + 34);
      ctx.closePath(); ctx.fill();
    }
  }
  ctx.restore();
}

function night(ctx, theme, w, h, rnd) {
  skyGrad(ctx, theme, w, h, 440); stars(ctx, w, rnd, 130, 400); moon(ctx, w * 0.8, 96, 36);
  ridge(ctx, w, 470, 120, theme.palette.ground2, rnd, 0.75);
  groundGrad(ctx, theme, w, h, 468);
  ctx.save(); ctx.fillStyle = '#ffe9a8';
  for (let i = 0; i < 26; i++) { ctx.globalAlpha = 0.4 + rnd() * 0.6; ctx.beginPath(); ctx.arc(rnd() * w, 486 + rnd() * 96, 2, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore(); texture(ctx, w, h, rnd, 16, '#ffffff', 0.10, 480);
}
function room(ctx, theme, w, h, rnd) {
  const g = ctx.createLinearGradient(0, 0, 0, 430);
  g.addColorStop(0, theme.palette.sky); g.addColorStop(1, theme.palette.sky2);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, 430);
  ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = '#ffffff';
  for (let x = 30; x < w; x += 76) ctx.fillRect(x, 0, 26, 430);
  ctx.restore();
  // Window with a view.
  ctx.save();
  ctx.fillStyle = '#a8d4ea'; ctx.fillRect(560, 56, 176, 216);
  ctx.fillStyle = '#ffe08a'; ctx.beginPath(); ctx.arc(690, 104, 24, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  for (const [x, y] of [[606, 96], [640, 88]]) { ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = theme.palette.ground2;
  ctx.beginPath(); ctx.moveTo(560, 272); ctx.quadraticCurveTo(640, 196, 736, 248); ctx.lineTo(736, 272); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#7a5230'; ctx.lineWidth = 10; ctx.strokeRect(560, 56, 176, 216);
  ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(648, 56); ctx.lineTo(648, 272);
  ctx.moveTo(560, 164); ctx.lineTo(736, 164); ctx.stroke();
  ctx.fillStyle = theme.palette.accent; ctx.fillRect(540, 44, 34, 246); ctx.fillRect(722, 44, 34, 246);
  ctx.restore();
  // Picture frame + shelf.
  ctx.save(); ctx.strokeStyle = '#7a5230'; ctx.lineWidth = 8; ctx.strokeRect(84, 84, 150, 112);
  ctx.fillStyle = '#fdf6e0'; ctx.fillRect(88, 88, 142, 104);
  ctx.fillStyle = theme.palette.accent; ctx.beginPath(); ctx.arc(160, 140, 30, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7a5230'; ctx.fillRect(70, 330, 250, 12);
  for (let i = 0; i < 6; i++) { ctx.fillStyle = theme.colors[i % theme.colors.length]; ctx.fillRect(86 + i * 36, 288 - (i % 3) * 8, 24, 42 + (i % 3) * 8); }
  ctx.restore();
  ctx.fillStyle = '#8a5d3b'; ctx.fillRect(0, 424, w, 10);
  groundGrad(ctx, theme, w, h, 434);
  ctx.save(); ctx.strokeStyle = 'rgba(90,55,25,0.45)'; ctx.lineWidth = 3;
  for (let y = 466; y < h; y += 34) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  ctx.globalAlpha = 0.5; ctx.fillStyle = theme.palette.accent;
  ctx.beginPath(); ctx.ellipse(w / 2, 540, 250, 42, 0, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 0.5; ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.ellipse(w / 2, 540, 190, 30, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore(); texture(ctx, w, h, rnd, 10, '#ffffff', 0.08, 440);
}
function festival(ctx, theme, w, h, rnd) {
  skyGrad(ctx, theme, w, h, 430); stars(ctx, w, rnd, 60, 300); moon(ctx, w * 0.12, 82, 28);
  bunting(ctx, w, 44, 34, theme.colors, rnd);
  ridge(ctx, w, 478, 90, theme.palette.ground2, rnd, 0.8);
  groundGrad(ctx, theme, w, h, 472);
  ctx.save();
  for (let i = 0; i < 9; i++) {
    const x = 52 + i * 88 + rnd() * 20, y = 428 + rnd() * 26;
    ctx.strokeStyle = 'rgba(20,20,30,0.8)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x, y + 52); ctx.lineTo(x, y); ctx.stroke();
    ctx.globalAlpha = 0.35; ctx.fillStyle = theme.colors[i % theme.colors.length];
    ctx.beginPath(); ctx.arc(x, y - 8, 30, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1; ctx.beginPath(); ctx.ellipse(x, y - 8, 17, 21, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(x, y - 8, 8, 21, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore(); texture(ctx, w, h, rnd, 20, '#ffffff', 0.12, 490);
}
function garden(ctx, theme, w, h, rnd) {
  skyGrad(ctx, theme, w, h, 380);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#ffd76a';
  ctx.beginPath(); ctx.arc(w * 0.82, 90, 62, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(w * 0.82, 90, 34, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.85; ctx.fillStyle = '#ffffff';
  for (const [x, y, s] of [[150, 84, 1], [440, 60, 0.7]]) {
    for (const [dx, dy, r] of [[0, 0, 26], [-30, 6, 18], [30, 6, 20]]) {
      ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
  ridge(ctx, w, 450, 100, theme.palette.ground2, rnd, 0.65);
  groundGrad(ctx, theme, w, h, 448);
  // Flower beds.
  for (let bed = 0; bed < 3; bed++) {
    const y = 492 + bed * 38;
    ctx.save(); ctx.fillStyle = 'rgba(90,55,25,0.55)';
    ctx.beginPath(); ctx.ellipse(w / 2, y + 12, 360 - bed * 40, 17, 0, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 30; i++) {
      ctx.fillStyle = theme.colors[Math.floor(rnd() * theme.colors.length)];
      ctx.beginPath(); ctx.arc(70 + rnd() * (w - 140), y + rnd() * 14, 3.4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  // Hedge blobs.
  ctx.save(); ctx.fillStyle = theme.palette.ground2;
  for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.arc(30 + i * 82, 452 + (i % 2) * 8, 34, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore(); texture(ctx, w, h, rnd, 18, '#ffffff', 0.12, 470);
}
function harbor(ctx, theme, w, h, rnd, t) {
  skyGrad(ctx, theme, w, h, 350);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#ffd76a';
  ctx.beginPath(); ctx.arc(w * 0.5, 96, 66, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(w * 0.5, 96, 36, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  ridge(ctx, w, 392, 110, theme.palette.ground2, rnd, 0.5);
  const g = ctx.createLinearGradient(0, 352, 0, h);
  g.addColorStop(0, theme.palette.ground); g.addColorStop(1, theme.palette.ground2);
  ctx.fillStyle = g; ctx.fillRect(0, 352, w, h - 352);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let row = 0; row < 5; row++) {
    const y = 384 + row * 30;
    for (let i = 0; i < 6; i++) {
      const x = ((i * 150 + row * 53 + Math.sin(t / 800 + row * 1.3) * 9) % (w + 80)) - 40;
      ctx.beginPath(); ctx.arc(x, y, 24, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
    }
  }
  ctx.restore();
  // Pier.
  ctx.save(); ctx.fillStyle = '#8a5d3b'; ctx.fillRect(0, 516, w, 18);
  ctx.fillStyle = '#6d490a';
  for (let x = 26; x < w; x += 92) ctx.fillRect(x, 516, 16, 84);
  ctx.strokeStyle = 'rgba(60,38,16,0.6)'; ctx.lineWidth = 3;
  for (let x = 8; x < w; x += 46) { ctx.beginPath(); ctx.moveTo(x, 516); ctx.lineTo(x, 534); ctx.stroke(); }
  ctx.restore(); texture(ctx, w, h, rnd, 12, '#ffffff', 0.14, 370);
}
function mountain(ctx, theme, w, h, rnd) {
  skyGrad(ctx, theme, w, h, 420);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#ffe08a';
  ctx.beginPath(); ctx.arc(w * 0.16, 90, 58, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(w * 0.16, 90, 32, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  ridge(ctx, w, 460, 240, theme.palette.sky2, rnd, 0.85);
  // Snow caps on the far ridge.
  ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.9)';
  for (let i = 0; i < 5; i++) {
    const x = 90 + i * 160 + rnd() * 40, y = 238 + rnd() * 60;
    ctx.beginPath(); ctx.moveTo(x - 34, y + 30); ctx.lineTo(x, y); ctx.lineTo(x + 34, y + 30);
    ctx.lineTo(x + 12, y + 18); ctx.lineTo(x, y + 28); ctx.lineTo(x - 14, y + 16); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  ridge(ctx, w, 520, 150, theme.palette.ground2, rnd, 0.95);
  groundGrad(ctx, theme, w, h, 512);
  texture(ctx, w, h, rnd, 24, '#ffffff', 0.13, 500);
}

export function drawBackground(ctx, theme, w, h, t = 0) {
  const rnd = lcg(theme.id + ':' + theme.bg);
  switch (theme.bg) {
    case 'night': night(ctx, theme, w, h, rnd); break;
    case 'room': room(ctx, theme, w, h, rnd); break;
    case 'festival': festival(ctx, theme, w, h, rnd); break;
    case 'garden': garden(ctx, theme, w, h, rnd); break;
    case 'harbor': harbor(ctx, theme, w, h, rnd, t); break;
    case 'mountain': mountain(ctx, theme, w, h, rnd); break;
    default: return false;
  }
  vignette(ctx, w, h);
  return true;
}

// Painted backdrops part A: hills, sea, city, forest, desert and snow scenes.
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
function sun(ctx, x, y, r, color) {
  ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(x, y, r * 1.9, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
function cloud(ctx, x, y, s, alpha) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = '#ffffff';
  for (const [dx, dy, r] of [[0, 0, 26], [-30, 6, 18], [30, 6, 20], [4, -12, 19]]) {
    ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
function ridge(ctx, w, baseY, amp, color, rnd, alpha) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(0, baseY);
  const steps = 7;
  for (let i = 1; i <= steps; i++) {
    const x = (w / steps) * i, y = baseY - amp * (0.35 + rnd() * 0.85);
    ctx.quadraticCurveTo(x - w / steps / 2, y - amp * 0.35, x, baseY - amp * rnd() * 0.4);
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
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,25,35,0.20)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
}
function pineSil(ctx, x, y, s, color) {
  ctx.save(); ctx.fillStyle = color; ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillRect(-3, -14, 6, 16);
  for (let i = 0; i < 3; i++) {
    const wdt = 30 - i * 7, yy = -14 - i * 20;
    ctx.beginPath(); ctx.moveTo(-wdt, yy); ctx.lineTo(0, yy - 30); ctx.lineTo(wdt, yy); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

function hills(ctx, theme, w, h, rnd) {
  skyGrad(ctx, theme, w, h, 380); sun(ctx, w * 0.8, 92, 34, '#ffd76a');
  cloud(ctx, 140, 84, 1, 0.85); cloud(ctx, 430, 58, 0.7, 0.7); cloud(ctx, 660, 140, 0.8, 0.6);
  ridge(ctx, w, 400, 130, theme.palette.ground2, rnd, 0.55);
  ridge(ctx, w, 470, 90, theme.palette.ground, rnd, 0.9);
  groundGrad(ctx, theme, w, h, 470);
  ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = theme.palette.accent;
  for (let i = 0; i < 46; i++) { ctx.beginPath(); ctx.arc(rnd() * w, 480 + rnd() * 110, 2.4, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore(); texture(ctx, w, h, rnd, 26, '#ffffff', 0.14, 470);
}
function sea(ctx, theme, w, h, rnd, t) {
  skyGrad(ctx, theme, w, h, 330); sun(ctx, w * 0.16, 88, 32, '#ffe08a');
  cloud(ctx, 360, 76, 0.9, 0.85); cloud(ctx, 640, 120, 0.7, 0.65);
  const g = ctx.createLinearGradient(0, 330, 0, h);
  g.addColorStop(0, theme.palette.ground); g.addColorStop(1, theme.palette.ground2);
  ctx.fillStyle = g; ctx.fillRect(0, 330, w, h - 330);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let row = 0; row < 7; row++) {
    const y = 356 + row * 34;
    for (let i = 0; i < 6; i++) {
      const x = ((i * 150 + row * 47 + Math.sin(t / 900 + row) * 8) % (w + 80)) - 40;
      ctx.beginPath(); ctx.arc(x, y, 26, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
    }
  }
  ctx.restore();
  ctx.fillStyle = 'rgba(255,240,200,0.85)'; ctx.fillRect(0, 548, w, 52);
  texture(ctx, w, h, rnd, 16, '#c9a45c', 0.3, 556);
}
function city(ctx, theme, w, h, rnd) {
  skyGrad(ctx, theme, w, h, 430); sun(ctx, w * 0.84, 84, 30, '#ffd76a');
  cloud(ctx, 180, 70, 0.8, 0.7); cloud(ctx, 520, 110, 0.65, 0.55);
  for (const [base, alpha, tone] of [[452, 0.45, theme.palette.sky2], [492, 0.95, theme.palette.ground2]]) {
    let x = -10;
    while (x < w + 10) {
      const bw = 62 + rnd() * 66, bh = 130 + rnd() * 210;
      ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = tone;
      ctx.fillRect(x, base - bh, bw, bh + 160);
      ctx.globalAlpha = alpha * 0.95; ctx.fillStyle = '#ffe9a8';
      for (let wy = base - bh + 16; wy < base - 14; wy += 26)
        for (let wx = x + 9; wx < x + bw - 12; wx += 20)
          if (rnd() > 0.45) ctx.fillRect(wx, wy, 10, 13);
      ctx.restore(); x += bw + 6 + rnd() * 14;
    }
  }
  groundGrad(ctx, theme, w, h, 492);
  ctx.save(); ctx.strokeStyle = 'rgba(255,246,223,0.75)'; ctx.lineWidth = 5; ctx.setLineDash([34, 26]);
  ctx.beginPath(); ctx.moveTo(0, 548); ctx.lineTo(w, 548); ctx.stroke(); ctx.restore();
}
function forest(ctx, theme, w, h, rnd) {
  skyGrad(ctx, theme, w, h, 360); sun(ctx, w * 0.72, 86, 30, '#ffe9a8');
  cloud(ctx, 170, 80, 0.85, 0.75);
  ridge(ctx, w, 430, 110, theme.palette.ground2, rnd, 0.6);
  for (let i = 0; i < 13; i++) pineSil(ctx, 26 + i * 62 + rnd() * 22, 452 + rnd() * 22, 1.15 + rnd() * 0.7, theme.palette.ground2);
  groundGrad(ctx, theme, w, h, 452);
  for (let i = 0; i < 7; i++) pineSil(ctx, 40 + i * 118 + rnd() * 30, 512 + rnd() * 30, 0.85 + rnd() * 0.5, theme.palette.ground);
  texture(ctx, w, h, rnd, 30, '#ffffff', 0.12, 470);
}
function desert(ctx, theme, w, h, rnd) {
  skyGrad(ctx, theme, w, h, 360); sun(ctx, w * 0.5, 108, 44, '#ffb84d');
  cloud(ctx, 140, 72, 0.7, 0.6); cloud(ctx, 660, 64, 0.8, 0.55);
  ridge(ctx, w, 440, 120, theme.palette.ground2, rnd, 0.75);
  ridge(ctx, w, 510, 80, theme.palette.ground, rnd, 1);
  groundGrad(ctx, theme, w, h, 500);
  ctx.save(); ctx.strokeStyle = 'rgba(160,95,40,0.4)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const y = 452 + i * 13;
    ctx.beginPath(); ctx.moveTo(rnd() * 200, y);
    ctx.bezierCurveTo(260, y - 16, 520, y + 16, 620 + rnd() * 180, y - 6); ctx.stroke();
  }
  ctx.restore(); texture(ctx, w, h, rnd, 20, '#ffffff', 0.16, 500);
}
function snow(ctx, theme, w, h, rnd) {
  skyGrad(ctx, theme, w, h, 380); sun(ctx, w * 0.2, 88, 30, '#fff3c4');
  cloud(ctx, 420, 74, 0.95, 0.9); cloud(ctx, 680, 126, 0.7, 0.75);
  ridge(ctx, w, 430, 150, '#cfe0ea', rnd, 0.95);
  ridge(ctx, w, 500, 80, '#eef6fb', rnd, 1);
  ctx.fillStyle = theme.palette.ground; ctx.fillRect(0, 492, w, h - 492);
  for (let i = 0; i < 9; i++) pineSil(ctx, 36 + i * 92 + rnd() * 26, 508 + rnd() * 26, 0.9 + rnd() * 0.6, theme.palette.ground2);
  ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.92)';
  for (let i = 0; i < 90; i++) { ctx.beginPath(); ctx.arc(rnd() * w, rnd() * h, 1.6 + rnd() * 2.2, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore(); texture(ctx, w, h, rnd, 18, '#9db8c9', 0.3, 505);
}

export function drawBackground(ctx, theme, w, h, t = 0) {
  const rnd = lcg(theme.id + ':' + theme.bg);
  switch (theme.bg) {
    case 'hills': hills(ctx, theme, w, h, rnd); break;
    case 'sea': sea(ctx, theme, w, h, rnd, t); break;
    case 'city': city(ctx, theme, w, h, rnd); break;
    case 'forest': forest(ctx, theme, w, h, rnd); break;
    case 'desert': desert(ctx, theme, w, h, rnd); break;
    case 'snow': snow(ctx, theme, w, h, rnd); break;
    default: return false;
  }
  vignette(ctx, w, h);
  return true;
}

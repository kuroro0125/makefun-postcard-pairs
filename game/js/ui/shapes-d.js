// Object sprites D: flag, snail, car, tent, cactus, snowman, pumpkin, guitar.
const INK = '#22333d';
function S(ctx) { ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; }
function C(ctx, x, y, r, fill) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); }
function E(ctx, x, y, rx, ry, fill, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); }
function R(ctx, x, y, w, h, fill) { ctx.beginPath(); ctx.rect(x, y, w, h); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); }
function P(ctx, pts, fill) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); }
function L(ctx, x1, y1, x2, y2, color = INK, width = 3) { ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); }
function eye(ctx, x, y, r = 3) { ctx.save(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + r * 0.35, y - r * 0.35, r * 0.38, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }

export const SHAPES_D = {
  flag(ctx, o) {
    S(ctx); const r = o.r;
    L(ctx, -r * 0.62, r * 0.98, -r * 0.62, -r * 0.95, '#8a5d3b', 6);
    C(ctx, -r * 0.62, -r * 1.0, r * 0.11, '#f2c14e');
    ctx.beginPath(); ctx.moveTo(-r * 0.62, -r * 0.92);
    ctx.bezierCurveTo(-r * 0.1, -r * 1.12, r * 0.35, -r * 0.68, r * 0.95, -r * 0.86);
    ctx.lineTo(r * 0.95, -r * 0.2);
    ctx.bezierCurveTo(r * 0.35, -r * 0.02, -r * 0.1, -r * 0.46, -r * 0.62, -r * 0.26);
    ctx.closePath(); ctx.fillStyle = o.color; ctx.fill(); ctx.stroke();
    ctx.save(); ctx.clip(); ctx.fillStyle = o.color2;
    ctx.fillRect(-r * 0.62, -r * 0.62, r * 1.6, r * 0.24); ctx.restore();
    C(ctx, r * 0.16, -r * 0.55, r * 0.17, '#fffaf0');
    R(ctx, -r * 0.82, r * 0.92, r * 0.4, r * 0.12, o.color2);
  },
  snail(ctx, o) {
    S(ctx); const r = o.r;
    ctx.beginPath();
    ctx.moveTo(-r * 0.95, r * 0.78);
    ctx.quadraticCurveTo(r * 0.5, r * 0.95, r * 0.78, r * 0.55);
    ctx.quadraticCurveTo(r * 1.0, r * 0.1, r * 0.72, -r * 0.3);
    ctx.lineTo(r * 0.42, r * 0.55);
    ctx.quadraticCurveTo(-r * 0.4, r * 0.62, -r * 0.95, r * 0.78);
    ctx.closePath(); ctx.fillStyle = o.color2; ctx.fill(); ctx.stroke();
    C(ctx, -r * 0.32, -r * 0.12, r * 0.68, o.color);
    ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(-r * 0.32, -r * 0.12, r * 0.48, 0.4, Math.PI * 1.9); ctx.stroke();
    ctx.beginPath(); ctx.arc(-r * 0.32, -r * 0.12, r * 0.28, Math.PI * 0.9, Math.PI * 2.4); ctx.stroke();
    ctx.restore();
    C(ctx, -r * 0.32, -r * 0.12, r * 0.12, o.color2);
    L(ctx, r * 0.62, -r * 0.34, r * 0.5, -r * 0.85, INK, 4);
    L(ctx, r * 0.8, -r * 0.3, r * 0.88, -r * 0.82, INK, 4);
    C(ctx, r * 0.48, -r * 0.9, r * 0.12, o.color2);
    C(ctx, r * 0.9, -r * 0.88, r * 0.12, o.color2);
    eye(ctx, r * 0.72, -r * 0.05, r * 0.085);
    ctx.beginPath(); ctx.arc(r * 0.8, r * 0.14, r * 0.14, -0.2 * Math.PI, 0.6 * Math.PI); ctx.stroke();
    E(ctx, r * 0.58, r * 0.18, r * 0.11, r * 0.07, '#ffb3c2');
  },
  car(ctx, o) {
    S(ctx); const r = o.r;
    P(ctx, [[-r * 0.55, -r * 0.08], [-r * 0.32, -r * 0.58], [r * 0.38, -r * 0.58], [r * 0.68, -r * 0.08]], o.color);
    P(ctx, [[-r * 0.4, -r * 0.14], [-r * 0.24, -r * 0.48], [-r * 0.02, -r * 0.48], [-r * 0.02, -r * 0.14]], '#bfe6f5');
    P(ctx, [[r * 0.08, -r * 0.14], [r * 0.08, -r * 0.48], [r * 0.32, -r * 0.48], [r * 0.54, -r * 0.14]], '#bfe6f5');
    ctx.beginPath();
    ctx.moveTo(-r * 1.0, r * 0.45); ctx.lineTo(-r * 1.0, r * 0.02);
    ctx.quadraticCurveTo(-r * 1.0, -r * 0.14, -r * 0.78, -r * 0.14);
    ctx.lineTo(r * 0.78, -r * 0.14);
    ctx.quadraticCurveTo(r * 1.02, -r * 0.1, r * 1.02, r * 0.16);
    ctx.lineTo(r * 1.02, r * 0.45); ctx.closePath();
    ctx.fillStyle = o.color; ctx.fill(); ctx.stroke();
    ctx.save(); ctx.fillStyle = o.color2; ctx.fillRect(-r * 1.0, r * 0.22, r * 2.02, r * 0.14); ctx.restore();
    C(ctx, r * 0.92, r * 0.02, r * 0.11, '#ffe9a8');
    R(ctx, -r * 1.02, r * 0.02, r * 0.12, r * 0.18, o.color2);
    L(ctx, r * 0.16, r * 0.02, r * 0.34, r * 0.02, INK, 4);
    for (const wx of [-0.62, 0.62]) {
      C(ctx, r * wx, r * 0.52, r * 0.27, '#2b3a44');
      C(ctx, r * wx, r * 0.52, r * 0.13, '#dfe9ee');
      C(ctx, r * wx, r * 0.52, r * 0.05, o.color2);
    }
  },
  tent(ctx, o) {
    S(ctx); const r = o.r;
    P(ctx, [[0, -r * 0.92], [r * 1.0, r * 0.85], [-r * 1.0, r * 0.85]], o.color);
    P(ctx, [[0, -r * 0.92], [r * 1.0, r * 0.85], [r * 0.34, r * 0.85], [0, -r * 0.2]], o.color2);
    P(ctx, [[0, -r * 0.28], [r * 0.42, r * 0.85], [-r * 0.42, r * 0.85]], '#5b3a24');
    P(ctx, [[0, -r * 0.28], [r * 0.42, r * 0.85], [0, r * 0.85]], '#7a5230');
    L(ctx, 0, -r * 0.92, 0, -r * 1.18, INK, 4);
    P(ctx, [[0, -r * 1.18], [r * 0.42, -r * 1.06], [0, -r * 0.94]], o.color2);
    L(ctx, -r * 0.85, r * 0.85, -r * 1.12, r * 1.0); L(ctx, r * 0.85, r * 0.85, r * 1.12, r * 1.0);
    C(ctx, -r * 0.62, r * 0.3, r * 0.09, '#fffaf0');
  },
  cactus(ctx, o) {
    S(ctx); const r = o.r;
    ctx.beginPath();
    ctx.moveTo(-r * 0.3, r * 0.95); ctx.lineTo(-r * 0.3, -r * 0.62);
    ctx.arc(0, -r * 0.62, r * 0.3, Math.PI, 0);
    ctx.lineTo(r * 0.3, r * 0.95); ctx.closePath();
    ctx.fillStyle = o.color; ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-r * 0.3, r * 0.05); ctx.lineTo(-r * 0.68, r * 0.05);
    ctx.lineTo(-r * 0.68, -r * 0.42); ctx.arc(-r * 0.52, -r * 0.42, r * 0.16, Math.PI, 0);
    ctx.lineTo(-r * 0.36, r * 0.32); ctx.lineTo(-r * 0.3, r * 0.32);
    ctx.closePath(); ctx.fillStyle = o.color; ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(r * 0.3, -r * 0.18); ctx.lineTo(r * 0.66, -r * 0.18);
    ctx.lineTo(r * 0.66, -r * 0.66); ctx.arc(r * 0.5, -r * 0.66, r * 0.16, Math.PI, 0);
    ctx.lineTo(r * 0.34, r * 0.08); ctx.lineTo(r * 0.3, r * 0.08);
    ctx.closePath(); ctx.fillStyle = o.color; ctx.fill(); ctx.stroke();
    L(ctx, 0, -r * 0.8, 0, r * 0.85, 'rgba(0,0,0,0.25)', 3);
    for (const [x, y] of [[-0.16, -0.4], [0.16, -0.05], [-0.14, 0.4], [0.15, 0.65], [-0.52, -0.2], [0.5, -0.42]])
      L(ctx, r * x - 4, r * y, r * x + 4, r * y, '#fffaf0', 2.5);
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
      E(ctx, Math.cos(a) * r * 0.17, -r * 1.0 + Math.sin(a) * r * 0.17, r * 0.15, r * 0.11, o.color2, a);
    }
    C(ctx, 0, -r * 1.0, r * 0.11, '#ffe9a8');
    E(ctx, 0, r * 1.0, r * 0.62, r * 0.13, '#d9b878');
  },
  snowman(ctx, o) {
    S(ctx); const r = o.r;
    L(ctx, -r * 0.55, r * 0.05, -r * 1.0, -r * 0.32, '#7a5230', 5);
    L(ctx, -r * 0.82, -r * 0.18, -r * 0.98, -r * 0.48, '#7a5230', 4);
    L(ctx, r * 0.55, r * 0.05, r * 1.0, -r * 0.4, '#7a5230', 5);
    L(ctx, r * 0.84, -r * 0.26, r * 1.04, -r * 0.52, '#7a5230', 4);
    C(ctx, 0, r * 0.52, r * 0.62, o.color);
    C(ctx, 0, -r * 0.34, r * 0.46, o.color);
    R(ctx, -r * 0.42, -r * 1.02, r * 0.84, r * 0.34, o.color2);
    R(ctx, -r * 0.58, -r * 0.72, r * 1.16, r * 0.13, o.color2);
    eye(ctx, -r * 0.17, -r * 0.44, r * 0.07); eye(ctx, r * 0.17, -r * 0.44, r * 0.07);
    P(ctx, [[0, -r * 0.36], [r * 0.52, -r * 0.26], [0, -r * 0.18]], '#f2762e');
    ctx.beginPath(); ctx.arc(0, -r * 0.2, r * 0.24, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
    E(ctx, -r * 0.34, -r * 0.22, r * 0.11, r * 0.07, '#ffb3c2');
    ctx.save(); ctx.fillStyle = o.color2; ctx.fillRect(-r * 0.44, -r * 0.02, r * 0.88, r * 0.18);
    ctx.fillRect(r * 0.2, r * 0.14, r * 0.2, r * 0.44); ctx.restore();
    C(ctx, 0, r * 0.42, r * 0.07, INK); C(ctx, 0, r * 0.68, r * 0.07, INK);
  },
  pumpkin(ctx, o) {
    S(ctx); const r = o.r;
    P(ctx, [[-r * 0.1, -r * 0.72], [r * 0.06, -r * 1.05], [r * 0.3, -r * 1.0], [r * 0.18, -r * 0.7]], '#3d8b4f');
    E(ctx, 0, r * 0.08, r * 0.92, r * 0.8, o.color);
    ctx.save(); ctx.strokeStyle = 'rgba(0,0,0,0.28)'; ctx.lineWidth = 3;
    for (const k of [-0.62, -0.32, 0.32, 0.62]) {
      ctx.beginPath(); ctx.ellipse(0, r * 0.08, Math.abs(k) * r, r * 0.78, 0, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
    E(ctx, 0, r * 0.08, r * 0.92, r * 0.8, null);
    P(ctx, [[-r * 0.48, -r * 0.22], [-r * 0.18, -r * 0.22], [-r * 0.33, r * 0.06]], o.color2);
    P(ctx, [[r * 0.18, -r * 0.22], [r * 0.48, -r * 0.22], [r * 0.33, r * 0.06]], o.color2);
    P(ctx, [[-r * 0.1, r * 0.08], [r * 0.1, r * 0.08], [0, r * 0.26]], o.color2);
    ctx.beginPath();
    ctx.moveTo(-r * 0.55, r * 0.34);
    ctx.lineTo(-r * 0.36, r * 0.56); ctx.lineTo(-r * 0.2, r * 0.4);
    ctx.lineTo(0, r * 0.62); ctx.lineTo(r * 0.2, r * 0.4);
    ctx.lineTo(r * 0.36, r * 0.56); ctx.lineTo(r * 0.55, r * 0.34);
    ctx.quadraticCurveTo(0, r * 0.82, -r * 0.55, r * 0.34);
    ctx.closePath(); ctx.fillStyle = o.color2; ctx.fill(); ctx.stroke();
  },
  guitar(ctx, o) {
    S(ctx); const r = o.r;
    ctx.save(); ctx.rotate(0.65);
    R(ctx, -r * 0.13, -r * 1.28, r * 0.26, r * 0.95, '#8a5d3b');
    R(ctx, -r * 0.2, -r * 1.52, r * 0.4, r * 0.3, o.color2);
    for (let i = 0; i < 4; i++) L(ctx, -r * 0.13, -r * (0.55 + i * 0.2), r * 0.13, -r * (0.55 + i * 0.2), 'rgba(0,0,0,0.35)', 2);
    C(ctx, 0, r * 0.02, r * 0.52, o.color);
    C(ctx, 0, r * 0.58, r * 0.68, o.color);
    C(ctx, 0, r * 0.12, r * 0.24, '#4a2f1d');
    ctx.save(); ctx.strokeStyle = o.color2; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, r * 0.12, r * 0.31, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    L(ctx, -r * 0.09, -r * 1.45, -r * 0.09, r * 0.72, 'rgba(255,255,255,0.75)', 2);
    L(ctx, r * 0.09, -r * 1.45, r * 0.09, r * 0.72, 'rgba(255,255,255,0.75)', 2);
    R(ctx, -r * 0.28, r * 0.66, r * 0.56, r * 0.12, '#4a2f1d');
    ctx.restore();
  },
};

// Object sprites B: balloon, kite, star, moon, sun, cloud, bird, fish.
const INK = '#22333d';
function S(ctx) { ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; }
function C(ctx, x, y, r, fill) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); }
function E(ctx, x, y, rx, ry, fill, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); }
function R(ctx, x, y, w, h, fill) { ctx.beginPath(); ctx.rect(x, y, w, h); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); }
function P(ctx, pts, fill) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); }
function L(ctx, x1, y1, x2, y2, color = INK, width = 3) { ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); }
function eye(ctx, x, y, r = 3) { ctx.save(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + r * 0.35, y - r * 0.35, r * 0.38, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }

export const SHAPES_B = {
  balloon(ctx, o) {
    S(ctx); const r = o.r;
    L(ctx, -r * 0.3, r * 0.42, -r * 0.3, r * 0.78); L(ctx, r * 0.3, r * 0.42, r * 0.3, r * 0.78);
    L(ctx, 0, r * 0.5, 0, r * 0.78);
    R(ctx, -r * 0.36, r * 0.78, r * 0.72, r * 0.34, '#8a5d3b');
    E(ctx, 0, -r * 0.28, r * 0.78, r * 0.86, o.color);
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, -r * 0.28, r * 0.78, r * 0.86, 0, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = o.color2;
    ctx.fillRect(-r * 0.28, -r * 1.2, r * 0.24, r * 1.9);
    ctx.fillRect(r * 0.16, -r * 1.2, r * 0.24, r * 1.9);
    ctx.globalAlpha = 0.35; ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(-r * 0.34, -r * 0.62, r * 0.18, r * 0.3, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    E(ctx, 0, -r * 0.28, r * 0.78, r * 0.86, null);
  },
  kite(ctx, o) {
    S(ctx); const r = o.r;
    P(ctx, [[0, -r * 0.98], [r * 0.62, -r * 0.18], [0, r * 0.72], [-r * 0.62, -r * 0.18]], o.color);
    P(ctx, [[0, -r * 0.98], [r * 0.62, -r * 0.18], [0, -r * 0.18]], o.color2);
    P(ctx, [[0, r * 0.72], [-r * 0.62, -r * 0.18], [0, -r * 0.18]], o.color2);
    L(ctx, 0, -r * 0.98, 0, r * 0.72); L(ctx, -r * 0.62, -r * 0.18, r * 0.62, -r * 0.18);
    ctx.beginPath(); ctx.moveTo(0, r * 0.72);
    ctx.bezierCurveTo(r * 0.4, r * 0.9, -r * 0.35, r * 1.0, r * 0.15, r * 1.18); ctx.stroke();
    P(ctx, [[r * 0.18, r * 0.86], [r * 0.48, r * 0.78], [r * 0.34, r * 1.02]], o.color2);
    P(ctx, [[-r * 0.12, r * 1.02], [r * 0.16, r * 0.96], [r * 0.02, r * 1.2]], o.color);
  },
  star(ctx, o) {
    S(ctx); const r = o.r, pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5, rad = i % 2 ? r * 0.46 : r * 0.98;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    P(ctx, pts, o.color);
    C(ctx, 0, 0, r * 0.2, o.color2);
    eye(ctx, -r * 0.16, -r * 0.08, r * 0.07); eye(ctx, r * 0.16, -r * 0.08, r * 0.07);
    ctx.beginPath(); ctx.arc(0, r * 0.08, r * 0.16, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  },
  moon(ctx, o) {
    S(ctx); const r = o.r;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.92, Math.PI * 0.32, Math.PI * 1.68);
    ctx.quadraticCurveTo(r * 0.85, 0, Math.cos(Math.PI * 0.32) * r * 0.92, Math.sin(Math.PI * 0.32) * r * 0.92);
    ctx.closePath(); ctx.fillStyle = o.color; ctx.fill(); ctx.stroke();
    C(ctx, -r * 0.42, -r * 0.3, r * 0.13, o.color2);
    C(ctx, -r * 0.55, r * 0.28, r * 0.1, o.color2);
    eye(ctx, -r * 0.3, -r * 0.02, r * 0.07);
    ctx.beginPath(); ctx.arc(-r * 0.38, r * 0.14, r * 0.15, 0.1 * Math.PI, 0.7 * Math.PI); ctx.stroke();
    const sx = r * 0.62, sy = -r * 0.62, sr = r * 0.24, pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5, rad = i % 2 ? sr * 0.45 : sr;
      pts.push([sx + Math.cos(a) * rad, sy + Math.sin(a) * rad]);
    }
    P(ctx, pts, o.color2);
  },
  sun(ctx, o) {
    S(ctx); const r = o.r;
    ctx.save(); ctx.fillStyle = o.color2;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const x1 = Math.cos(a - 0.16) * r * 0.72, y1 = Math.sin(a - 0.16) * r * 0.72;
      const x2 = Math.cos(a) * r * 1.05, y2 = Math.sin(a) * r * 1.05;
      const x3 = Math.cos(a + 0.16) * r * 0.72, y3 = Math.sin(a + 0.16) * r * 0.72;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    C(ctx, 0, 0, r * 0.72, o.color);
    eye(ctx, -r * 0.24, -r * 0.1, r * 0.08); eye(ctx, r * 0.24, -r * 0.1, r * 0.08);
    ctx.beginPath(); ctx.arc(0, r * 0.1, r * 0.3, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.save(); ctx.globalAlpha = 0.55; ctx.fillStyle = '#ff9d8a';
    ctx.beginPath(); ctx.arc(-r * 0.42, r * 0.16, r * 0.13, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(r * 0.42, r * 0.16, r * 0.13, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  },
  cloud(ctx, o) {
    S(ctx); const r = o.r;
    ctx.beginPath();
    ctx.arc(-r * 0.48, r * 0.18, r * 0.42, Math.PI * 0.5, Math.PI * 1.55);
    ctx.arc(-r * 0.12, -r * 0.28, r * 0.52, Math.PI * 1.05, Math.PI * 1.95);
    ctx.arc(r * 0.48, -r * 0.08, r * 0.44, Math.PI * 1.35, Math.PI * 0.5);
    ctx.closePath(); ctx.fillStyle = o.color; ctx.fill(); ctx.stroke();
    eye(ctx, -r * 0.18, r * 0.02, r * 0.07); eye(ctx, r * 0.2, r * 0.02, r * 0.07);
    ctx.beginPath(); ctx.arc(0, r * 0.14, r * 0.17, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = o.color2;
    ctx.beginPath(); ctx.arc(-r * 0.42, r * 0.2, r * 0.13, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(r * 0.44, r * 0.2, r * 0.13, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  },
  bird(ctx, o) {
    S(ctx); const r = o.r;
    P(ctx, [[-r * 0.55, r * 0.1], [-r * 1.0, -r * 0.28], [-r * 0.92, r * 0.42], [-r * 0.5, r * 0.45]], o.color2);
    E(ctx, 0, r * 0.12, r * 0.72, r * 0.58, o.color, -0.25);
    E(ctx, r * 0.08, r * 0.34, r * 0.44, r * 0.32, '#fffaf0', -0.25);
    C(ctx, r * 0.52, -r * 0.42, r * 0.42, o.color);
    P(ctx, [[r * 0.86, -r * 0.48], [r * 1.22, -r * 0.32], [r * 0.84, -r * 0.18]], '#f2a03c');
    eye(ctx, r * 0.62, -r * 0.5, r * 0.09);
    ctx.beginPath(); ctx.ellipse(-r * 0.08, r * 0.05, r * 0.42, r * 0.26, -0.55, 0, Math.PI * 2);
    ctx.fillStyle = o.color2; ctx.fill(); ctx.stroke();
    L(ctx, r * 0.42, -r * 0.82, r * 0.3, -r * 1.05, INK, 4);
    L(ctx, r * 0.58, -r * 0.8, r * 0.62, -r * 1.05, INK, 4);
    L(ctx, -r * 0.1, r * 0.68, -r * 0.1, r * 0.92, '#f2a03c', 4);
    L(ctx, r * 0.24, r * 0.66, r * 0.24, r * 0.92, '#f2a03c', 4);
  },
  fish(ctx, o) {
    S(ctx); const r = o.r;
    P(ctx, [[-r * 0.55, 0], [-r * 1.02, -r * 0.52], [-r * 1.02, r * 0.52]], o.color2);
    ctx.beginPath();
    ctx.moveTo(-r * 0.68, 0);
    ctx.quadraticCurveTo(-r * 0.1, -r * 0.72, r * 0.55, -r * 0.4);
    ctx.quadraticCurveTo(r * 1.0, 0, r * 0.55, r * 0.4);
    ctx.quadraticCurveTo(-r * 0.1, r * 0.72, -r * 0.68, 0);
    ctx.closePath(); ctx.fillStyle = o.color; ctx.fill(); ctx.stroke();
    ctx.save(); ctx.beginPath();
    ctx.moveTo(-r * 0.68, 0);
    ctx.quadraticCurveTo(-r * 0.1, -r * 0.72, r * 0.55, -r * 0.4);
    ctx.quadraticCurveTo(r * 1.0, 0, r * 0.55, r * 0.4);
    ctx.quadraticCurveTo(-r * 0.1, r * 0.72, -r * 0.68, 0);
    ctx.clip(); ctx.fillStyle = o.color2;
    ctx.fillRect(-r * 0.28, -r * 0.8, r * 0.24, r * 1.6);
    ctx.fillRect(r * 0.14, -r * 0.8, r * 0.24, r * 1.6);
    ctx.restore();
    P(ctx, [[-r * 0.05, -r * 0.52], [r * 0.3, -r * 0.88], [r * 0.42, -r * 0.42]], o.color2);
    eye(ctx, r * 0.58, -r * 0.12, r * 0.1);
    ctx.beginPath(); ctx.arc(r * 0.78, r * 0.12, r * 0.13, -0.4 * Math.PI, 0.55 * Math.PI); ctx.stroke();
    ctx.save(); ctx.globalAlpha = 0.6; ctx.strokeStyle = '#7fc4de'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(r * 0.95, -r * 0.62, r * 0.13, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(r * 1.12, -r * 0.92, r * 0.09, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  },
};

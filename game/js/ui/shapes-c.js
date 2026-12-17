// Object sprites C: cat, dog, flower, mushroom, teapot, cup, book, key.
const INK = '#22333d';
function S(ctx) { ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; }
function C(ctx, x, y, r, fill) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); }
function E(ctx, x, y, rx, ry, fill, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); }
function R(ctx, x, y, w, h, fill) { ctx.beginPath(); ctx.rect(x, y, w, h); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); }
function P(ctx, pts, fill) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); }
function L(ctx, x1, y1, x2, y2, color = INK, width = 3) { ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); }
function eye(ctx, x, y, r = 3) { ctx.save(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + r * 0.35, y - r * 0.35, r * 0.38, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }

export const SHAPES_C = {
  cat(ctx, o) {
    S(ctx); const r = o.r;
    ctx.beginPath(); ctx.moveTo(-r * 0.55, r * 0.75);
    ctx.bezierCurveTo(-r * 1.15, r * 0.7, -r * 1.1, -r * 0.25, -r * 0.72, -r * 0.42);
    ctx.strokeStyle = o.color; ctx.lineWidth = r * 0.24; ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 3;
    E(ctx, 0, r * 0.42, r * 0.62, r * 0.56, o.color);
    E(ctx, 0, r * 0.58, r * 0.34, r * 0.36, '#fffaf0');
    P(ctx, [[-r * 0.52, -r * 0.52], [-r * 0.58, -r * 1.0], [-r * 0.08, -r * 0.74]], o.color);
    P(ctx, [[r * 0.52, -r * 0.52], [r * 0.58, -r * 1.0], [r * 0.08, -r * 0.74]], o.color);
    P(ctx, [[-r * 0.46, -r * 0.62], [-r * 0.48, -r * 0.88], [-r * 0.2, -r * 0.7]], '#ffb3c2');
    P(ctx, [[r * 0.46, -r * 0.62], [r * 0.48, -r * 0.88], [r * 0.2, -r * 0.7]], '#ffb3c2');
    C(ctx, 0, -r * 0.38, r * 0.56, o.color);
    P(ctx, [[-r * 0.2, -r * 0.9], [-r * 0.1, -r * 0.68], [0, -r * 0.9], [r * 0.1, -r * 0.68], [r * 0.2, -r * 0.9]], o.color2);
    eye(ctx, -r * 0.22, -r * 0.42, r * 0.085); eye(ctx, r * 0.22, -r * 0.42, r * 0.085);
    P(ctx, [[-r * 0.07, -r * 0.26], [r * 0.07, -r * 0.26], [0, -r * 0.16]], '#ff8fab');
    ctx.beginPath(); ctx.arc(-r * 0.09, -r * 0.14, r * 0.09, 0, Math.PI * 0.85); ctx.stroke();
    ctx.beginPath(); ctx.arc(r * 0.09, -r * 0.14, r * 0.09, Math.PI * 0.15, Math.PI); ctx.stroke();
    L(ctx, -r * 0.34, -r * 0.24, -r * 0.72, -r * 0.3); L(ctx, -r * 0.34, -r * 0.14, -r * 0.7, -r * 0.08);
    L(ctx, r * 0.34, -r * 0.24, r * 0.72, -r * 0.3); L(ctx, r * 0.34, -r * 0.14, r * 0.7, -r * 0.08);
    E(ctx, -r * 0.36, r * 0.92, r * 0.24, r * 0.13, o.color);
    E(ctx, r * 0.36, r * 0.92, r * 0.24, r * 0.13, o.color);
    ctx.save(); ctx.fillStyle = o.color2; ctx.fillRect(-r * 0.4, -r * 0.02, r * 0.8, r * 0.14); ctx.restore();
    C(ctx, 0, r * 0.16, r * 0.1, '#f2c14e');
  },
  dog(ctx, o) {
    S(ctx); const r = o.r;
    ctx.beginPath(); ctx.moveTo(-r * 0.6, r * 0.6);
    ctx.quadraticCurveTo(-r * 1.05, r * 0.3, -r * 0.92, -r * 0.18);
    ctx.strokeStyle = o.color; ctx.lineWidth = r * 0.2; ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 3;
    E(ctx, -r * 0.05, r * 0.42, r * 0.68, r * 0.54, o.color);
    E(ctx, r * 0.05, r * 0.6, r * 0.38, r * 0.34, '#fffaf0');
    E(ctx, -r * 0.52, -r * 0.34, r * 0.24, r * 0.46, o.color2, 0.35);
    E(ctx, r * 0.52, -r * 0.34, r * 0.24, r * 0.46, o.color2, -0.35);
    C(ctx, 0, -r * 0.4, r * 0.56, o.color);
    E(ctx, r * 0.3, -r * 0.58, r * 0.24, r * 0.2, o.color2, -0.4);
    E(ctx, 0, -r * 0.14, r * 0.34, r * 0.26, '#fffaf0');
    eye(ctx, -r * 0.22, -r * 0.48, r * 0.085); eye(ctx, r * 0.24, -r * 0.48, r * 0.085);
    E(ctx, 0, -r * 0.24, r * 0.13, r * 0.1, INK);
    ctx.beginPath(); ctx.arc(0, -r * 0.12, r * 0.2, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    E(ctx, 0, r * 0.08, r * 0.13, r * 0.17, '#ff8fab');
    E(ctx, -r * 0.4, r * 0.92, r * 0.26, r * 0.13, o.color);
    E(ctx, r * 0.34, r * 0.92, r * 0.26, r * 0.13, o.color);
    ctx.save(); ctx.fillStyle = o.color2; ctx.fillRect(-r * 0.42, r * 0.0, r * 0.84, r * 0.15); ctx.restore();
  },
  flower(ctx, o) {
    S(ctx); const r = o.r;
    ctx.beginPath(); ctx.moveTo(0, r * 0.1); ctx.quadraticCurveTo(r * 0.08, r * 0.55, 0, r * 0.98);
    ctx.strokeStyle = '#3d8b4f'; ctx.lineWidth = 5; ctx.stroke(); ctx.strokeStyle = INK; ctx.lineWidth = 3;
    E(ctx, -r * 0.34, r * 0.62, r * 0.34, r * 0.16, '#4caf6d', -0.6);
    E(ctx, r * 0.34, r * 0.78, r * 0.34, r * 0.16, '#4caf6d', 0.6);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 - Math.PI / 2;
      E(ctx, Math.cos(a) * r * 0.48, -r * 0.32 + Math.sin(a) * r * 0.48, r * 0.36, r * 0.26, o.color, a);
    }
    C(ctx, 0, -r * 0.32, r * 0.34, o.color2);
    eye(ctx, -r * 0.13, -r * 0.4, r * 0.07); eye(ctx, r * 0.13, -r * 0.4, r * 0.07);
    ctx.beginPath(); ctx.arc(0, -r * 0.28, r * 0.15, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  },
  mushroom(ctx, o) {
    S(ctx); const r = o.r;
    P(ctx, [[-r * 0.34, r * 0.95], [-r * 0.26, r * 0.1], [r * 0.26, r * 0.1], [r * 0.34, r * 0.95]], '#fff3da');
    ctx.beginPath(); ctx.arc(0, r * 0.12, r * 0.92, Math.PI, 0);
    ctx.quadraticCurveTo(0, r * 0.34, -r * 0.92, r * 0.12);
    ctx.closePath(); ctx.fillStyle = o.color; ctx.fill(); ctx.stroke();
    C(ctx, -r * 0.45, -r * 0.3, r * 0.17, o.color2);
    C(ctx, r * 0.3, -r * 0.52, r * 0.2, o.color2);
    C(ctx, r * 0.58, -r * 0.08, r * 0.13, o.color2);
    C(ctx, -r * 0.08, -r * 0.14, r * 0.11, o.color2);
    eye(ctx, -r * 0.14, r * 0.52, r * 0.07); eye(ctx, r * 0.14, r * 0.52, r * 0.07);
    ctx.beginPath(); ctx.arc(0, r * 0.62, r * 0.14, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    E(ctx, -r * 0.3, r * 0.72, r * 0.11, r * 0.07, '#ffb3c2');
    E(ctx, r * 0.3, r * 0.72, r * 0.11, r * 0.07, '#ffb3c2');
  },
  teapot(ctx, o) {
    S(ctx); const r = o.r;
    ctx.beginPath(); ctx.arc(r * 0.68, r * 0.05, r * 0.34, -Math.PI * 0.55, Math.PI * 0.55);
    ctx.strokeStyle = o.color; ctx.lineWidth = r * 0.17; ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 3;
    P(ctx, [[-r * 0.52, -r * 0.05], [-r * 1.05, -r * 0.48], [-r * 0.94, -r * 0.08], [-r * 0.6, r * 0.28]], o.color);
    E(ctx, 0, r * 0.18, r * 0.74, r * 0.62, o.color);
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, r * 0.18, r * 0.74, r * 0.62, 0, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = o.color2; ctx.fillRect(-r * 0.8, r * 0.3, r * 1.6, r * 0.22);
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-r * 0.45 + i * r * 0.3, r * 0.41, r * 0.06, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
    E(ctx, 0, r * 0.18, r * 0.74, r * 0.62, null);
    ctx.beginPath(); ctx.arc(0, -r * 0.34, r * 0.4, Math.PI, 0);
    ctx.closePath(); ctx.fillStyle = o.color2; ctx.fill(); ctx.stroke();
    C(ctx, 0, -r * 0.72, r * 0.14, o.color);
    L(ctx, -r * 0.4, r * 0.82, r * 0.4, r * 0.82, INK, 4);
    ctx.save(); ctx.globalAlpha = 0.55; ctx.strokeStyle = '#9db3ba'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(-r * 1.02, -r * 0.62);
    ctx.bezierCurveTo(-r * 1.2, -r * 0.85, -r * 0.88, -r * 0.95, -r * 1.0, -r * 1.18); ctx.stroke();
    ctx.restore();
  },
  cup(ctx, o) {
    S(ctx); const r = o.r;
    ctx.beginPath(); ctx.arc(r * 0.62, r * 0.02, r * 0.32, -Math.PI * 0.55, Math.PI * 0.55);
    ctx.strokeStyle = o.color; ctx.lineWidth = r * 0.16; ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 3;
    P(ctx, [[-r * 0.66, -r * 0.42], [r * 0.66, -r * 0.42], [r * 0.52, r * 0.58], [-r * 0.52, r * 0.58]], o.color);
    E(ctx, 0, -r * 0.42, r * 0.66, r * 0.17, '#8a5d3b');
    E(ctx, -r * 0.18, -r * 0.44, r * 0.2, r * 0.07, '#c99a6b');
    ctx.save(); ctx.fillStyle = o.color2; ctx.fillRect(-r * 0.6, r * 0.08, r * 1.2, r * 0.2); ctx.restore();
    C(ctx, 0, r * 0.18, r * 0.09, '#ffffff');
    E(ctx, 0, r * 0.78, r * 0.85, r * 0.18, o.color2);
    ctx.save(); ctx.globalAlpha = 0.55; ctx.strokeStyle = '#9db3ba'; ctx.lineWidth = 3.5;
    for (const dx of [-0.28, 0.05, 0.36]) {
      ctx.beginPath(); ctx.moveTo(r * dx, -r * 0.66);
      ctx.bezierCurveTo(r * (dx - 0.16), -r * 0.86, r * (dx + 0.16), -r * 0.96, r * dx, -r * 1.16); ctx.stroke();
    }
    ctx.restore();
  },
  book(ctx, o) {
    S(ctx); const r = o.r;
    R(ctx, -r * 0.62, -r * 0.82, r * 1.24, r * 1.64, o.color);
    R(ctx, -r * 0.62, -r * 0.82, r * 0.24, r * 1.64, o.color2);
    R(ctx, r * 0.44, -r * 0.7, r * 0.18, r * 1.4, '#fffaf0');
    R(ctx, -r * 0.2, -r * 0.56, r * 0.52, r * 0.44, '#fffaf0');
    const sx = r * 0.06, sy = -r * 0.34, sr = r * 0.17, pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5, rad = i % 2 ? sr * 0.45 : sr;
      pts.push([sx + Math.cos(a) * rad, sy + Math.sin(a) * rad]);
    }
    P(ctx, pts, o.color2);
    L(ctx, -r * 0.18, r * 0.12, r * 0.3, r * 0.12, '#fffaf0', 4);
    L(ctx, -r * 0.18, r * 0.36, r * 0.3, r * 0.36, '#fffaf0', 4);
    P(ctx, [[r * 0.18, r * 0.82], [r * 0.18, r * 1.12], [r * 0.3, r * 1.0], [r * 0.42, r * 1.12], [r * 0.42, r * 0.82]], o.color2);
  },
  key(ctx, o) {
    S(ctx); const r = o.r;
    ctx.save(); ctx.rotate(-0.6);
    ctx.beginPath(); ctx.arc(-r * 0.52, 0, r * 0.44, 0, Math.PI * 2);
    ctx.strokeStyle = o.color; ctx.lineWidth = r * 0.26; ctx.stroke();
    ctx.beginPath(); ctx.arc(-r * 0.52, 0, r * 0.57, 0, Math.PI * 2); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.arc(-r * 0.52, 0, r * 0.31, 0, Math.PI * 2); ctx.stroke();
    R(ctx, -r * 0.12, -r * 0.13, r * 1.12, r * 0.26, o.color);
    R(ctx, r * 0.62, r * 0.13, r * 0.2, r * 0.34, o.color);
    R(ctx, r * 0.9, r * 0.13, r * 0.2, r * 0.46, o.color);
    C(ctx, -r * 0.52, 0, r * 0.12, o.color2);
    ctx.restore();
    ctx.save(); ctx.strokeStyle = o.color2; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(-r * 0.78, -r * 0.62, r * 0.2, 0.4, Math.PI * 1.5); ctx.stroke(); ctx.restore();
  },
};

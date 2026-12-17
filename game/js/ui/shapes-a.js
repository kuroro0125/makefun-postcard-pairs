// Object sprites A: tree, pine, house, lamp, bench, boat, buoy, umbrella.
const INK = '#22333d';
function S(ctx) { ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; }
function C(ctx, x, y, r, fill) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); }
function E(ctx, x, y, rx, ry, fill, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); }
function R(ctx, x, y, w, h, fill) { ctx.beginPath(); ctx.rect(x, y, w, h); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); }
function P(ctx, pts, fill) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); }
function L(ctx, x1, y1, x2, y2, color = INK, width = 3) { ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); }

export const SHAPES_A = {
  tree(ctx, o) {
    S(ctx); const r = o.r;
    R(ctx, -r * 0.13, r * 0.25, r * 0.26, r * 0.72, '#8a5d3b');
    L(ctx, 0, r * 0.3, -r * 0.42, -r * 0.05, '#8a5d3b', 5);
    L(ctx, 0, r * 0.22, r * 0.44, -r * 0.12, '#8a5d3b', 5);
    C(ctx, -r * 0.45, -r * 0.28, r * 0.52, o.color);
    C(ctx, r * 0.45, -r * 0.28, r * 0.52, o.color);
    C(ctx, 0, -r * 0.62, r * 0.62, o.color);
    C(ctx, -r * 0.3, -r * 0.55, r * 0.11, o.color2);
    C(ctx, r * 0.34, -r * 0.3, r * 0.11, o.color2);
    C(ctx, r * 0.05, -r * 0.85, r * 0.11, o.color2);
  },
  pine(ctx, o) {
    S(ctx); const r = o.r;
    R(ctx, -r * 0.12, r * 0.55, r * 0.24, r * 0.42, '#8a5d3b');
    P(ctx, [[-r * 0.85, r * 0.62], [0, -r * 0.05], [r * 0.85, r * 0.62]], o.color);
    P(ctx, [[-r * 0.68, r * 0.18], [0, -r * 0.5], [r * 0.68, r * 0.18]], o.color);
    P(ctx, [[-r * 0.48, -r * 0.28], [0, -r * 0.98], [r * 0.48, -r * 0.28]], o.color);
    C(ctx, -r * 0.3, r * 0.3, r * 0.1, o.color2);
    C(ctx, r * 0.26, -r * 0.08, r * 0.1, o.color2);
    C(ctx, 0, -r * 0.55, r * 0.1, o.color2);
  },
  house(ctx, o) {
    S(ctx); const r = o.r;
    R(ctx, r * 0.42, -r * 0.78, r * 0.26, r * 0.5, '#9db3ba');
    R(ctx, -r * 0.72, -r * 0.18, r * 1.44, r * 1.05, o.color);
    P(ctx, [[-r * 0.92, -r * 0.16], [0, -r * 0.95], [r * 0.92, -r * 0.16]], o.color2);
    R(ctx, -r * 0.2, r * 0.28, r * 0.4, r * 0.59, '#7a5230');
    C(ctx, r * 0.1, r * 0.58, r * 0.055, '#f2c14e');
    R(ctx, -r * 0.58, r * 0.08, r * 0.3, r * 0.3, '#bfe6f5');
    R(ctx, r * 0.3, r * 0.08, r * 0.3, r * 0.3, '#bfe6f5');
    L(ctx, -r * 0.43, r * 0.08, -r * 0.43, r * 0.38); L(ctx, r * 0.45, r * 0.08, r * 0.45, r * 0.38);
  },
  lamp(ctx, o) {
    S(ctx); const r = o.r;
    ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#ffe9a8';
    ctx.beginPath(); ctx.arc(r * 0.34, -r * 0.62, r * 0.62, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    L(ctx, -r * 0.3, r * 0.95, -r * 0.3, -r * 0.72, INK, 5);
    ctx.beginPath(); ctx.arc(r * 0.02, -r * 0.72, r * 0.32, Math.PI, 0); ctx.stroke();
    R(ctx, -r * 0.48, r * 0.9, r * 0.36, r * 0.12, o.color2);
    P(ctx, [[r * 0.12, -r * 0.72], [r * 0.56, -r * 0.72], [r * 0.48, -r * 0.38], [r * 0.2, -r * 0.38]], o.color);
    C(ctx, r * 0.34, -r * 0.52, r * 0.13, '#fff3c4');
    L(ctx, r * 0.34, -r * 0.38, r * 0.34, -r * 0.24, INK, 3);
  },
  bench(ctx, o) {
    S(ctx); const r = o.r;
    R(ctx, -r * 0.9, -r * 0.52, r * 1.8, r * 0.2, o.color);
    R(ctx, -r * 0.9, -r * 0.18, r * 1.8, r * 0.2, o.color);
    R(ctx, -r * 0.95, r * 0.22, r * 1.9, r * 0.22, o.color2);
    L(ctx, -r * 0.78, -r * 0.52, -r * 0.78, r * 0.9, INK, 5);
    L(ctx, r * 0.78, -r * 0.52, r * 0.78, r * 0.9, INK, 5);
    L(ctx, -r * 0.78, r * 0.62, r * 0.78, r * 0.62, INK, 4);
    C(ctx, -r * 0.6, -r * 0.42, r * 0.06, INK); C(ctx, r * 0.6, -r * 0.42, r * 0.06, INK);
  },
  boat(ctx, o) {
    S(ctx); const r = o.r;
    L(ctx, -r * 0.05, r * 0.3, -r * 0.05, -r * 0.95, '#7a5230', 5);
    P(ctx, [[r * 0.04, -r * 0.92], [r * 0.04, r * 0.22], [r * 0.72, r * 0.22]], o.color2);
    P(ctx, [[-r * 0.14, -r * 0.78], [-r * 0.14, r * 0.22], [-r * 0.62, r * 0.22]], '#fffaf0');
    P(ctx, [[-r * 0.05, -r * 0.95], [r * 0.38, -r * 0.84], [-r * 0.05, -r * 0.72]], o.color);
    P(ctx, [[-r * 0.95, r * 0.3], [r * 0.95, r * 0.3], [r * 0.66, r * 0.82], [-r * 0.6, r * 0.82]], o.color);
    L(ctx, -r * 0.82, r * 0.52, r * 0.82, r * 0.52, '#fffaf0', 4);
    C(ctx, -r * 0.34, r * 0.64, r * 0.09, '#fffaf0'); C(ctx, r * 0.3, r * 0.64, r * 0.09, '#fffaf0');
  },
  buoy(ctx, o) {
    S(ctx); const r = o.r;
    C(ctx, 0, -r * 0.78, r * 0.16, o.color2);
    L(ctx, 0, -r * 0.62, 0, -r * 0.34, INK, 4);
    P(ctx, [[-r * 0.42, -r * 0.36], [r * 0.42, -r * 0.36], [r * 0.66, r * 0.55], [-r * 0.66, r * 0.55]], o.color);
    R(ctx, -r * 0.55, -r * 0.02, r * 1.1, r * 0.3, '#fffaf0');
    E(ctx, 0, r * 0.72, r * 0.72, r * 0.2, o.color2);
    C(ctx, 0, r * 0.13, r * 0.11, o.color2);
  },
  umbrella(ctx, o) {
    S(ctx); const r = o.r;
    for (let i = 0; i < 4; i++) {
      const a0 = Math.PI + (i * Math.PI) / 4, a1 = Math.PI + ((i + 1) * Math.PI) / 4;
      ctx.beginPath(); ctx.moveTo(0, -r * 0.12);
      ctx.arc(0, -r * 0.12, r * 0.98, a0, a1); ctx.closePath();
      ctx.fillStyle = i % 2 ? o.color2 : o.color; ctx.fill(); ctx.stroke();
    }
    ctx.save(); ctx.fillStyle = o.color;
    for (let i = 0; i < 4; i++) {
      const x = -r * 0.735 + i * r * 0.49;
      ctx.beginPath(); ctx.arc(x, -r * 0.12, r * 0.245, 0, Math.PI); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    L(ctx, 0, -r * 1.18, 0, -r * 0.95, INK, 4);
    ctx.beginPath(); ctx.moveTo(0, -r * 0.12); ctx.lineTo(0, r * 0.78);
    ctx.arc(r * 0.18, r * 0.78, r * 0.18, Math.PI, 0, true); ctx.stroke();
  },
};

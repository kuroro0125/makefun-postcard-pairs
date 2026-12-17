// Object sprites E: hat, clock, castle, train, bicycle, lighthouse, windmill, anchor.
const INK = '#22333d';
function S(ctx) { ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; }
function C(ctx, x, y, r, fill) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); }
function E(ctx, x, y, rx, ry, fill, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); }
function R(ctx, x, y, w, h, fill) { ctx.beginPath(); ctx.rect(x, y, w, h); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); }
function P(ctx, pts, fill) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); }
function L(ctx, x1, y1, x2, y2, color = INK, width = 3) { ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); }

export const SHAPES_E = {
  hat(ctx, o) {
    S(ctx); const r = o.r;
    ctx.beginPath();
    ctx.moveTo(-r * 0.58, r * 0.42);
    ctx.quadraticCurveTo(-r * 0.62, -r * 0.55, -r * 0.1, -r * 0.78);
    ctx.quadraticCurveTo(r * 0.55, -r * 1.02, r * 0.62, -r * 0.5);
    ctx.quadraticCurveTo(r * 0.66, r * 0.05, r * 0.58, r * 0.42);
    ctx.closePath(); ctx.fillStyle = o.color; ctx.fill(); ctx.stroke();
    ctx.save(); ctx.fillStyle = o.color2; ctx.fillRect(-r * 0.6, r * 0.1, r * 1.2, r * 0.3); ctx.restore();
    P(ctx, [[r * 0.28, r * 0.25], [r * 0.72, r * 0.02], [r * 0.66, r * 0.44]], o.color2);
    P(ctx, [[r * 0.28, r * 0.25], [r * 0.6, r * 0.62], [r * 0.2, r * 0.58]], o.color2);
    C(ctx, r * 0.28, r * 0.25, r * 0.1, '#ffe9a8');
    E(ctx, 0, r * 0.55, r * 1.02, r * 0.26, o.color);
    E(ctx, 0, r * 0.5, r * 0.6, r * 0.15, o.color2);
  },
  clock(ctx, o) {
    S(ctx); const r = o.r;
    L(ctx, -r * 0.4, -r * 0.78, -r * 0.62, -r * 1.05, INK, 4);
    L(ctx, r * 0.4, -r * 0.78, r * 0.62, -r * 1.05, INK, 4);
    C(ctx, -r * 0.68, -r * 1.06, r * 0.2, o.color2);
    C(ctx, r * 0.68, -r * 1.06, r * 0.2, o.color2);
    L(ctx, -r * 0.45, r * 0.82, -r * 0.62, r * 1.05, INK, 5);
    L(ctx, r * 0.45, r * 0.82, r * 0.62, r * 1.05, INK, 5);
    C(ctx, 0, 0, r * 0.92, o.color);
    C(ctx, 0, 0, r * 0.74, '#fffaf0');
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      L(ctx, Math.cos(a) * r * 0.6, Math.sin(a) * r * 0.6,
        Math.cos(a) * r * 0.7, Math.sin(a) * r * 0.7, INK, i % 3 ? 2.5 : 4.5);
    }
    L(ctx, 0, 0, -r * 0.34, -r * 0.3, INK, 6);
    L(ctx, 0, 0, r * 0.42, -r * 0.42, o.color2, 5);
    C(ctx, 0, 0, r * 0.09, o.color2);
  },
  castle(ctx, o) {
    S(ctx); const r = o.r;
    R(ctx, -r * 0.88, -r * 0.42, r * 0.44, r * 1.32, o.color);
    R(ctx, r * 0.44, -r * 0.42, r * 0.44, r * 1.32, o.color);
    R(ctx, -r * 0.5, -r * 0.08, r * 1.0, r * 0.98, o.color);
    for (const tx of [-0.88, 0.44]) {
      for (let i = 0; i < 3; i++) R(ctx, r * tx + i * r * 0.16, -r * 0.58, r * 0.11, r * 0.18, o.color);
    }
    P(ctx, [[-r * 0.98, -r * 0.56], [-r * 0.66, -r * 1.12], [-r * 0.34, -r * 0.56]], o.color2);
    P(ctx, [[r * 0.34, -r * 0.56], [r * 0.66, -r * 1.12], [r * 0.98, -r * 0.56]], o.color2);
    L(ctx, -r * 0.66, -r * 1.12, -r * 0.66, -r * 1.34, INK, 3.5);
    P(ctx, [[-r * 0.66, -r * 1.34], [-r * 0.24, -r * 1.24], [-r * 0.66, -r * 1.12]], o.color2);
    ctx.beginPath(); ctx.moveTo(-r * 0.24, r * 0.9); ctx.lineTo(-r * 0.24, r * 0.38);
    ctx.arc(0, r * 0.38, r * 0.24, Math.PI, 0); ctx.lineTo(r * 0.24, r * 0.9); ctx.closePath();
    ctx.fillStyle = '#5b3a24'; ctx.fill(); ctx.stroke();
    R(ctx, -r * 0.78, -r * 0.18, r * 0.2, r * 0.3, '#ffe9a8');
    R(ctx, r * 0.58, -r * 0.18, r * 0.2, r * 0.3, '#ffe9a8');
    R(ctx, -r * 0.12, -r * 0.0, r * 0.24, r * 0.3, '#ffe9a8');
    L(ctx, -r * 0.5, r * 0.16, r * 0.5, r * 0.16, 'rgba(0,0,0,0.25)', 3);
  },
  train(ctx, o) {
    S(ctx); const r = o.r;
    ctx.save(); ctx.globalAlpha = 0.75; ctx.fillStyle = '#e8f1f5';
    for (const [x, y, cr] of [[-0.62, -0.92, 0.2], [-0.86, -1.12, 0.27], [-1.08, -1.34, 0.34]]) {
      ctx.beginPath(); ctx.arc(r * x, r * y, r * cr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    R(ctx, r * 0.3, -r * 0.62, r * 0.62, r * 1.0, o.color);
    R(ctx, r * 0.2, -r * 0.78, r * 0.82, r * 0.18, o.color2);
    R(ctx, r * 0.44, -r * 0.48, r * 0.36, r * 0.36, '#bfe6f5');
    R(ctx, -r * 0.92, -r * 0.18, r * 1.26, r * 0.56, o.color);
    R(ctx, -r * 0.78, -r * 0.52, r * 0.24, r * 0.36, o.color2);
    R(ctx, -r * 0.86, -r * 0.62, r * 0.4, r * 0.12, o.color2);
    C(ctx, -r * 0.28, -r * 0.3, r * 0.17, o.color2);
    P(ctx, [[-r * 0.92, r * 0.38], [-r * 1.18, r * 0.78], [-r * 0.68, r * 0.78]], o.color2);
    ctx.save(); ctx.fillStyle = o.color2; ctx.fillRect(-r * 0.92, r * 0.14, r * 1.84, r * 0.16); ctx.restore();
    for (const [wx, wr] of [[-0.66, 0.24], [-0.12, 0.24], [0.58, 0.3]]) {
      C(ctx, r * wx, r * 0.62, r * wr, '#2b3a44');
      C(ctx, r * wx, r * 0.62, r * wr * 0.48, '#dfe9ee');
    }
    L(ctx, -r * 1.15, r * 0.92, r * 1.1, r * 0.92, INK, 4);
    for (let i = 0; i < 5; i++) L(ctx, r * (-1.0 + i * 0.5), r * 0.86, r * (-1.0 + i * 0.5), r * 0.98, '#8a5d3b', 5);
  },
  bicycle(ctx, o) {
    S(ctx); const r = o.r;
    for (const wx of [-0.66, 0.66]) {
      C(ctx, r * wx, r * 0.52, r * 0.42, null);
      ctx.save(); ctx.strokeStyle = 'rgba(34,51,61,0.55)'; ctx.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(r * wx - Math.cos(a) * r * 0.4, r * 0.52 - Math.sin(a) * r * 0.4);
        ctx.lineTo(r * wx + Math.cos(a) * r * 0.4, r * 0.52 + Math.sin(a) * r * 0.4);
        ctx.stroke();
      }
      ctx.restore();
      C(ctx, r * wx, r * 0.52, r * 0.07, o.color2);
    }
    L(ctx, -r * 0.66, r * 0.52, -r * 0.34, -r * 0.28, o.color, 6);
    L(ctx, -r * 0.34, -r * 0.28, r * 0.44, -r * 0.22, o.color, 6);
    L(ctx, r * 0.44, -r * 0.22, r * 0.66, r * 0.52, o.color, 6);
    L(ctx, -r * 0.34, -r * 0.28, r * 0.02, r * 0.52, o.color, 6);
    L(ctx, r * 0.02, r * 0.52, r * 0.44, -r * 0.22, o.color, 6);
    L(ctx, -r * 0.66, r * 0.52, r * 0.02, r * 0.52, o.color, 5);
    L(ctx, -r * 0.34, -r * 0.28, -r * 0.4, -r * 0.52, INK, 5);
    E(ctx, -r * 0.42, -r * 0.56, r * 0.26, r * 0.1, o.color2);
    L(ctx, r * 0.44, -r * 0.22, r * 0.52, -r * 0.52, INK, 5);
    ctx.beginPath(); ctx.arc(r * 0.62, -r * 0.56, r * 0.16, Math.PI * 0.9, Math.PI * 2.1); ctx.stroke();
    C(ctx, r * 0.02, r * 0.52, r * 0.14, null);
    L(ctx, r * 0.02, r * 0.52, r * 0.2, r * 0.72, INK, 4);
    L(ctx, r * 0.02, r * 0.52, -r * 0.16, r * 0.32, INK, 4);
    R(ctx, r * 0.52, -r * 0.34, r * 0.42, r * 0.34, o.color2);
    L(ctx, r * 0.52, -r * 0.18, r * 0.94, -r * 0.18, 'rgba(0,0,0,0.3)', 3);
  },
  lighthouse(ctx, o) {
    S(ctx); const r = o.r;
    ctx.save(); ctx.globalAlpha = 0.28; ctx.fillStyle = '#ffe9a8';
    P(ctx, [[r * 0.18, -r * 0.72], [r * 1.5, -r * 1.05], [r * 1.5, -r * 0.4]], '#ffe9a8');
    ctx.restore();
    P(ctx, [[-r * 0.42, r * 0.95], [-r * 0.26, -r * 0.42], [r * 0.26, -r * 0.42], [r * 0.42, r * 0.95]], o.color);
    ctx.save();
    ctx.beginPath(); ctx.moveTo(-r * 0.42, r * 0.95); ctx.lineTo(-r * 0.26, -r * 0.42);
    ctx.lineTo(r * 0.26, -r * 0.42); ctx.lineTo(r * 0.42, r * 0.95); ctx.closePath(); ctx.clip();
    ctx.fillStyle = o.color2;
    ctx.fillRect(-r * 0.5, -r * 0.16, r, r * 0.34);
    ctx.fillRect(-r * 0.5, r * 0.44, r, r * 0.34);
    ctx.restore();
    P(ctx, [[-r * 0.42, r * 0.95], [-r * 0.26, -r * 0.42], [r * 0.26, -r * 0.42], [r * 0.42, r * 0.95]], null);
    R(ctx, -r * 0.4, -r * 0.56, r * 0.8, r * 0.15, INK);
    R(ctx, -r * 0.24, -r * 0.92, r * 0.48, r * 0.36, '#ffe9a8');
    C(ctx, 0, -r * 0.74, r * 0.13, '#fff6cf');
    P(ctx, [[-r * 0.36, -r * 0.92], [0, -r * 1.24], [r * 0.36, -r * 0.92]], o.color2);
    ctx.beginPath(); ctx.moveTo(-r * 0.14, r * 0.95); ctx.lineTo(-r * 0.14, r * 0.55);
    ctx.arc(0, r * 0.55, r * 0.14, Math.PI, 0); ctx.lineTo(r * 0.14, r * 0.95); ctx.closePath();
    ctx.fillStyle = '#5b3a24'; ctx.fill(); ctx.stroke();
    E(ctx, 0, r * 1.0, r * 0.66, r * 0.14, '#7d929e');
  },
  windmill(ctx, o) {
    S(ctx); const r = o.r;
    P(ctx, [[-r * 0.46, r * 0.98], [-r * 0.26, -r * 0.3], [r * 0.26, -r * 0.3], [r * 0.46, r * 0.98]], o.color);
    ctx.save(); ctx.fillStyle = o.color2; ctx.globalAlpha = 0.85;
    ctx.fillRect(-r * 0.38, r * 0.28, r * 0.76, r * 0.16); ctx.restore();
    P(ctx, [[-r * 0.4, -r * 0.28], [0, -r * 0.68], [r * 0.4, -r * 0.28]], o.color2);
    ctx.save(); ctx.translate(0, -r * 0.42); ctx.rotate(0.4);
    for (let i = 0; i < 4; i++) {
      ctx.save(); ctx.rotate((i * Math.PI) / 2);
      P(ctx, [[0, 0], [r * 0.16, -r * 0.2], [r * 0.2, -r * 0.92], [-r * 0.05, -r * 0.92]], '#fffaf0');
      L(ctx, 0, 0, r * 0.06, -r * 0.92, INK, 3.5);
      ctx.restore();
    }
    ctx.restore();
    C(ctx, 0, -r * 0.42, r * 0.13, o.color2);
    ctx.beginPath(); ctx.moveTo(-r * 0.16, r * 0.98); ctx.lineTo(-r * 0.16, r * 0.52);
    ctx.arc(0, r * 0.52, r * 0.16, Math.PI, 0); ctx.lineTo(r * 0.16, r * 0.98); ctx.closePath();
    ctx.fillStyle = '#5b3a24'; ctx.fill(); ctx.stroke();
    R(ctx, -r * 0.12, -r * 0.02, r * 0.24, r * 0.26, '#ffe9a8');
  },
  anchor(ctx, o) {
    S(ctx); const r = o.r;
    C(ctx, 0, -r * 0.8, r * 0.2, null);
    ctx.save(); ctx.strokeStyle = o.color; ctx.lineWidth = r * 0.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, -r * 0.6); ctx.lineTo(0, r * 0.72); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-r * 0.52, -r * 0.34); ctx.lineTo(r * 0.52, -r * 0.34); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, r * 0.1, r * 0.78, Math.PI * 0.18, Math.PI * 0.82); ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-r * 0.11, -r * 0.6); ctx.lineTo(-r * 0.11, r * 0.72); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(r * 0.11, -r * 0.6); ctx.lineTo(r * 0.11, r * 0.72); ctx.stroke();
    ctx.restore();
    C(ctx, -r * 0.58, -r * 0.34, r * 0.11, o.color2);
    C(ctx, r * 0.58, -r * 0.34, r * 0.11, o.color2);
    P(ctx, [[-r * 0.78, r * 0.32], [-r * 1.02, r * 0.72], [-r * 0.56, r * 0.66]], o.color);
    P(ctx, [[r * 0.78, r * 0.32], [r * 1.02, r * 0.72], [r * 0.56, r * 0.66]], o.color);
    ctx.save(); ctx.strokeStyle = o.color2; ctx.lineWidth = 4; ctx.setLineDash([7, 6]);
    ctx.beginPath(); ctx.moveTo(r * 0.14, -r * 0.86);
    ctx.bezierCurveTo(r * 0.7, -r * 0.7, r * 0.72, -r * 0.1, r * 0.4, r * 0.2); ctx.stroke();
    ctx.restore();
  },
};

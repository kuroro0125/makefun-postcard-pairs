// Colour parsing, distance and contrast helpers (hex based, no DOM).
export function hexToRgb(hex) {
  const h = String(hex).replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

export function rgbToHex(rgb) {
  const p = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
  return '#' + p(rgb.r) + p(rgb.g) + p(rgb.b);
}

function asRgb(c) {
  return typeof c === 'string' ? hexToRgb(c) : c;
}

export function rgbDist(a, b) {
  const A = asRgb(a);
  const B = asRgb(b);
  return Math.hypot(A.r - B.r, A.g - B.g, A.b - B.b);
}

export function farColor(rng, colors, fromHex, minDist) {
  let best = null;
  let bestD = -1;
  const qualifying = [];
  for (const c of colors) {
    const d = rgbDist(c, fromHex);
    if (d > bestD) { bestD = d; best = c; }
    if (d >= minDist) qualifying.push(c);
  }
  if (qualifying.length) return rng.pick(qualifying);
  return best;
}

export function contrastVs(hex, bgHex) {
  return rgbDist(hex, bgHex);
}

export function hslToHex(h, s, l) {
  const hh = ((h % 360) + 360) % 360 / 360;
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const f = (t) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  return rgbToHex({ r: f(hh + 1 / 3) * 255, g: f(hh) * 255, b: f(hh - 1 / 3) * 255 });
}

export function hexToHsl(hex) {
  const { r, g, b } = hexToRgb(hex);
  const R = r / 255, G = g / 255, B = b / 255;
  const max = Math.max(R, G, B), min = Math.min(R, G, B);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === R) h = ((G - B) / d + (G < B ? 6 : 0)) * 60;
  else if (max === G) h = ((B - R) / d + 2) * 60;
  else h = ((R - G) / d + 4) * 60;
  return { h, s, l };
}

export function colorName(hex) {
  const { h, s, l } = hexToHsl(hex);
  if (l < 0.12) return 'black';
  if (l > 0.92) return 'white';
  if (s < 0.14) return l < 0.45 ? 'grey' : 'pale grey';
  if (h < 15 || h >= 345) return 'red';
  if (h < 45) return 'orange';
  if (h < 70) return 'yellow';
  if (h < 160) return 'green';
  if (h < 200) return 'teal';
  if (h < 255) return 'blue';
  if (h < 290) return 'purple';
  return 'pink';
}

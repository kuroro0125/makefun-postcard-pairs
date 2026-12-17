// Colour-vision-deficiency simulation (Machado et al. severity 1.0, linear RGB).
import { hexToRgb } from './color.js';

const MATRICES = {
  protan: [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-0.003882, -0.048116, 1.051998],
  ],
  deutan: [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.011820, 0.042940, 0.968881],
  ],
  tritan: [
    [1.255528, -0.076749, -0.178779],
    [-0.078411, 0.930809, 0.147602],
    [0.004733, 0.691367, 0.303900],
  ],
};

const toLinear = (v) => {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
};
const toSrgb = (c) => {
  const cl = Math.max(0, Math.min(1, c));
  const v = cl <= 0.0031308 ? cl * 12.92 : 1.055 * Math.pow(cl, 1 / 2.4) - 0.055;
  return Math.round(v * 255);
};

export function simulateCvd(rgb, type) {
  const m = MATRICES[type];
  if (!m) throw new Error('unknown CVD type: ' + type);
  const lin = [toLinear(rgb.r), toLinear(rgb.g), toLinear(rgb.b)];
  const out = m.map((row) => row[0] * lin[0] + row[1] * lin[1] + row[2] * lin[2]);
  return { r: toSrgb(out[0]), g: toSrgb(out[1]), b: toSrgb(out[2]) };
}

export function simMinDist(hexA, hexB) {
  const A = hexToRgb(hexA);
  const B = hexToRgb(hexB);
  let worst = Infinity;
  for (const type of ['protan', 'deutan', 'tritan']) {
    const sa = simulateCvd(A, type);
    const sb = simulateCvd(B, type);
    const d = Math.hypot(sa.r - sb.r, sa.g - sb.g, sa.b - sb.b);
    if (d < worst) worst = d;
  }
  return worst;
}

export function cvdSafePair(hexA, hexB) {
  return simMinDist(hexA, hexB) >= 60;
}

// WebAudio sound: plucked effects and a gentle two-chord arpeggio loop.
let ctx = null;
let master = null;
let muted = false;
let bgmTimer = null;
let bgmStep = 0;

function ensure() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.9;
  master.connect(ctx.destination);
  return ctx;
}
function tone(freq, { at = 0, dur = 0.28, type = 'triangle', vol = 0.22, slide = 0 } = {}) {
  if (!ensure()) return;
  const t0 = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t0 + dur);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(vol, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain); gain.connect(master);
  osc.start(t0); osc.stop(t0 + dur + 0.05);
}
function pluck(freq, at, vol = 0.16) {
  tone(freq, { at, dur: 0.55, type: 'triangle', vol });
  tone(freq * 2, { at, dur: 0.22, type: 'sine', vol: vol * 0.35 });
}

export function find(combo = 0) {
  const base = 523.25 * Math.pow(2, Math.min(combo, 8) / 12);
  pluck(base, 0, 0.22);
  pluck(base * 1.5, 0.07, 0.18);
  tone(base * 2, { at: 0.14, dur: 0.4, type: 'sine', vol: 0.12 });
}
export function wrong() {
  tone(196, { dur: 0.3, type: 'sawtooth', vol: 0.1, slide: -70 });
  tone(147, { at: 0.05, dur: 0.34, type: 'sawtooth', vol: 0.09, slide: -50 });
}
export function hint() {
  pluck(880, 0, 0.16); pluck(1174.66, 0.1, 0.16); pluck(1567.98, 0.2, 0.14);
}
export function clear() {
  [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => pluck(f, i * 0.11, 0.2));
  tone(261.63, { at: 0.1, dur: 1.1, type: 'sine', vol: 0.1 });
  tone(392, { at: 0.1, dur: 1.1, type: 'sine', vol: 0.08 });
}
export function fail() {
  [392, 329.63, 261.63, 196].forEach((f, i) => tone(f, { at: i * 0.17, dur: 0.42, type: 'triangle', vol: 0.17 }));
}
export function click() { tone(740, { dur: 0.09, type: 'sine', vol: 0.1 }); }
export function tick() { tone(1046.5, { dur: 0.07, type: 'square', vol: 0.045 }); }
export function stamp() {
  tone(140, { dur: 0.16, type: 'sine', vol: 0.3, slide: -60 });
  tone(880, { at: 0.03, dur: 0.2, type: 'triangle', vol: 0.1 });
}
export function setMuted(value) {
  muted = !!value;
  if (master) master.gain.value = muted ? 0 : 0.9;
}
export function isMuted() { return muted; }

// Two soft chords (C major, then F major) plucked in a slow arpeggio.
const CHORDS = [
  [261.63, 329.63, 392, 523.25, 392, 329.63],
  [349.23, 440, 523.25, 698.46, 523.25, 440],
  [293.66, 369.99, 440, 587.33, 440, 369.99],
  [392, 493.88, 587.33, 783.99, 587.33, 493.88],
];
export function bgmStart() {
  if (bgmTimer || !ensure()) return;
  const step = () => {
    const bar = Math.floor(bgmStep / 6) % CHORDS.length;
    const note = CHORDS[bar][bgmStep % 6];
    pluck(note, 0, 0.055);
    if (bgmStep % 6 === 0) tone(CHORDS[bar][0] / 2, { dur: 2.2, type: 'sine', vol: 0.05 });
    bgmStep++;
  };
  step();
  bgmTimer = setInterval(step, 430);
}
export function bgmStop() {
  if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
}
export const startBgm = bgmStart;
export const stopBgm = bgmStop;

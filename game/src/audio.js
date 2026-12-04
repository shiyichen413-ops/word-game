// audio.js — tiny procedural WebAudio bleeps; no sound files, no network.
// Everything is wrapped so a browser that refuses audio (autoplay rules)
// simply stays silent and the game carries on.

let ctx = null;

function ac() {
  if (ctx) return ctx;
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
  } catch {
    ctx = null;
  }
  return ctx;
}

function blip(freq, seconds, type = "sine", gain = 0.05, when = 0) {
  const a = ac();
  if (!a) return;
  const t0 = a.currentTime + when;
  const osc = a.createOscillator();
  const amp = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + seconds);
  osc.connect(amp).connect(a.destination);
  osc.start(t0);
  osc.stop(t0 + seconds);
}

export const sfx = {
  take() { blip(660, 0.07, "triangle", 0.04); },
  putBack() { blip(330, 0.07, "triangle", 0.03); },
  goodWord(len) {
    blip(523, 0.1, "sine", 0.05);
    blip(659, 0.1, "sine", 0.05, 0.07);
    if (len >= 5) blip(784, 0.16, "sine", 0.05, 0.14);
    if (len >= 7) blip(1046, 0.22, "sine", 0.05, 0.22);
  },
  badWord() { blip(140, 0.18, "sawtooth", 0.04); },
  stone() { blip(90, 0.25, "square", 0.05); },
  melt() { blip(880, 0.2, "sine", 0.04); blip(1174, 0.25, "sine", 0.03, 0.08); },
  gameOver() {
    blip(392, 0.2, "triangle", 0.05);
    blip(330, 0.2, "triangle", 0.05, 0.18);
    blip(262, 0.4, "triangle", 0.05, 0.36);
  },
};

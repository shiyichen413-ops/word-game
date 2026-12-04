// random.js — a tiny seeded random number generator (mulberry32) so a given
// seed always deals the same letters: handy for fair replays and for the
// deterministic screenshot scenes.

export function makeRng(seed) {
  let state = (seed >>> 0) || 1;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pick(rng, items) {
  return items[Math.floor(rng() * items.length)];
}

// Letter dealing: vowels are common, workhorse consonants are common, and the
// glamorous letters (Q, Z, J, X) are rare — roughly the mix a real word game
// deals, weighted as one long string the dealer draws from.
const DEAL_BAG =
  "eeeeeeeeeeeeaaaaaaaaaiiiiiiiiioooooooonnnnnnnrrrrrrttttttllllssssuuuudddd" +
  "gggbbccmmppffhhvvwwyykjxqz";

export const LETTER_VALUES = {
  e: 1, a: 1, i: 1, o: 1, n: 1, r: 1, t: 1, l: 1, s: 1, u: 1,
  d: 2, g: 2, b: 3, c: 3, m: 3, p: 3, f: 4, h: 4, v: 4, w: 4, y: 4,
  k: 5, j: 8, x: 8, q: 10, z: 10,
};

export function dealLetter(rng) {
  const ch = DEAL_BAG[Math.floor(rng() * DEAL_BAG.length)];
  return { letter: ch, value: LETTER_VALUES[ch] || 1 };
}

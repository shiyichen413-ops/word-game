// input.js — the word tray: tiles the player has pulled out of the well,
// in the order they were typed, plus the scoring when a word is submitted.

import { isWord } from "./words.js";
import { takeLetter, returnTile, meltOneStone, freshness, tileAge, FRESH_SECONDS } from "./tiles.js";

export function createTray() {
  return { tiles: [] };
}

export function trayWord(tray) {
  return tray.tiles.map((t) => t.letter).join("");
}

export function trayType(tray, well, letter, now) {
  const tile = takeLetter(well, letter, now);
  if (!tile) return false;
  tray.tiles.push(tile);
  return true;
}

export function trayBackspace(tray, well) {
  const tile = tray.tiles.pop();
  if (tile) returnTile(well, tile);
  return Boolean(tile);
}

export function trayClear(tray, well) {
  while (tray.tiles.length > 0) {
    returnTile(well, tray.tiles.pop());
  }
}

// Scoring, kept readable enough to print on the end screen:
//   letter points — each tile's face value, doubled while it is FRESH
//   length bonus  — +20% for every letter past the third
//   ripe bonus    — up to +50%, scaled by how green the tiles still were
// A word of six or more letters also melts one stone tile out of the well.
export function traySubmit(tray, well, now, rng) {
  const word = trayWord(tray);
  if (word.length < 3 || !isWord(word)) {
    trayClear(tray, well);
    return { ok: false, word };
  }
  let letterPoints = 0;
  let freshUsed = 0;
  let ripeSum = 0;
  for (const tile of tray.tiles) {
    const young = tileAge(tile, now) < FRESH_SECONDS;
    letterPoints += tile.value * (young ? 2 : 1);
    if (young) freshUsed += 1;
    ripeSum += freshness(tile, now);
  }
  const lengthMult = 1 + 0.2 * Math.max(0, word.length - 3);
  const ripeMult = 1 + 0.5 * (ripeSum / tray.tiles.length);
  const points = Math.round(letterPoints * lengthMult * ripeMult);
  const melted = word.length >= 6 ? meltOneStone(well, rng) : null;
  tray.tiles = [];
  return { ok: true, word, points, freshUsed, melted: Boolean(melted) };
}

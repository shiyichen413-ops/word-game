// tiles.js — the letter well: six columns of tiles that fall, settle, ripen
// and rot. Pure model code; render.js turns these grid cells into pixels.

import { dealLetter } from "./random.js";

export const COLS = 6;
export const ROWS = 9; // a column this tall reaches the brim and ends the game
export const ROT_SECONDS = 26; // a tile goes from ripe to stone in this long
export const FRESH_SECONDS = 3; // used this young, a tile scores double

let nextId = 1;

export function createWell() {
  return { columns: Array.from({ length: COLS }, () => []) };
}

export function columnHeight(well, col) {
  return well.columns[col].length;
}

export function isBrimming(well) {
  return well.columns.some((col) => col.length >= ROWS);
}

export function tileAge(tile, now) {
  return now - tile.bornAt;
}

export function freshness(tile, now) {
  if (tile.stone) return 0;
  return Math.max(0, 1 - tileAge(tile, now) / ROT_SECONDS);
}

export function spawnTile(well, rng, now) {
  // Deal into one of the shortest columns so the well fills evenly and the
  // player is never buried by one unlucky tower.
  const heights = well.columns.map((c) => c.length);
  const lowest = Math.min(...heights);
  const candidates = heights
    .map((h, i) => (h === lowest ? i : -1))
    .filter((i) => i >= 0);
  const col = candidates[Math.floor(rng() * candidates.length)];
  if (well.columns[col].length >= ROWS) return null;
  const { letter, value } = dealLetter(rng);
  const tile = {
    id: nextId++,
    col,
    letter,
    value,
    bornAt: now,
    stone: false,
    displayRow: -1.2, // starts above the well and drops in
  };
  well.columns[col].push(tile);
  settle(well);
  return tile;
}

// Rows are counted from the floor up: the first tile in a column sits at
// row 0. After any change, every tile's target row is just its stack index.
export function settle(well) {
  for (const column of well.columns) {
    column.forEach((tile, index) => {
      tile.row = index;
    });
  }
}

export function updateWell(well, dt, now) {
  for (const column of well.columns) {
    for (const tile of column) {
      if (!tile.stone && tileAge(tile, now) >= ROT_SECONDS) tile.stone = true;
      const target = tile.row ?? 0;
      if (tile.displayRow < target) {
        tile.displayRow = Math.min(target, tile.displayRow + dt * 7);
      } else if (tile.displayRow > target) {
        tile.displayRow = target;
      }
    }
  }
}

// The freshest matching tile leaves first: it is worth the most, and taking
// it teaches the player to spend young letters before they spoil.
export function takeLetter(well, letter, now) {
  let best = null;
  for (const column of well.columns) {
    for (const tile of column) {
      if (tile.stone || tile.letter !== letter) continue;
      if (!best || tileAge(tile, now) < tileAge(best, now)) best = tile;
    }
  }
  if (!best) return null;
  const column = well.columns[best.col];
  column.splice(column.indexOf(best), 1);
  settle(well);
  return best;
}

export function returnTile(well, tile) {
  tile.displayRow = Math.max(tile.displayRow, well.columns[tile.col].length - 0.2);
  well.columns[tile.col].push(tile);
  settle(well);
}

export function meltOneStone(well, rng) {
  const stones = [];
  for (const column of well.columns) {
    for (const tile of column) if (tile.stone) stones.push(tile);
  }
  if (stones.length === 0) return null;
  const pickStone = stones[Math.floor(rng() * stones.length)];
  const column = well.columns[pickStone.col];
  column.splice(column.indexOf(pickStone), 1);
  settle(well);
  return pickStone;
}

export function allTiles(well) {
  return well.columns.flat();
}

export function stoneCount(well) {
  return allTiles(well).filter((t) => t.stone).length;
}

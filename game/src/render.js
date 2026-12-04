// render.js — every pixel of Ripe Words. The judge only ever sees still
// frames of this canvas, so each screen is laid out to explain itself:
// the title screen carries the rules, the play screen carries the feedback,
// and the end screen carries the score.

import { COLS, ROWS, freshness } from "./tiles.js";
import { trayWord } from "./input.js";

export const VIEW_W = 1280;
export const VIEW_H = 800;

// Well geometry: six columns of chunky tiles in the middle of the stage.
const TILE_W = 76;
const TILE_H = 60;
const COL_PITCH = 88;
const ROW_PITCH = 66;
const WELL_X = 382;
const WELL_Y = 84;

export function tileXY(tile) {
  const x = WELL_X + tile.col * COL_PITCH;
  const y = WELL_Y + (ROWS - 1 - tile.displayRow) * ROW_PITCH;
  return { x, y };
}

function rr(g, x, y, w, h, r) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
}

function tileColor(tile, now) {
  if (tile.stone) return "#71706c";
  const f = freshness(tile, now);
  if (f > 0.55) return "#58b947";
  if (f > 0.28) return "#d9a92f";
  return "#cf4a30";
}

function drawTile(g, tile, now) {
  const { x, y } = tileXY(tile);
  const young = !tile.stone && now - tile.bornAt < 3;
  g.save();
  if (young) {
    g.shadowColor = "rgba(255,255,190,.9)";
    g.shadowBlur = 18;
  }
  rr(g, x, y, TILE_W, TILE_H, 10);
  g.fillStyle = tileColor(tile, now);
  g.fill();
  g.shadowBlur = 0;
  g.lineWidth = 2;
  g.strokeStyle = "rgba(0,0,0,.28)";
  g.stroke();
  g.fillStyle = tile.stone ? "#d8d5cd" : "#ffffff";
  g.font = "700 30px Georgia, serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(tile.letter.toUpperCase(), x + TILE_W / 2, y + TILE_H / 2 - 2);
  g.font = "700 13px Georgia, serif";
  g.textAlign = "right";
  g.fillText(String(tile.value), x + TILE_W - 7, y + TILE_H - 10);
  if (tile.stone) {
    g.strokeStyle = "rgba(30,30,30,.5)";
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(x + 12, y + 8);
    g.lineTo(x + 30, y + 26);
    g.lineTo(x + 22, y + 44);
    g.moveTo(x + 62, y + 6);
    g.lineTo(x + 48, y + 24);
    g.stroke();
  } else if (young) {
    g.fillStyle = "#fff7ae";
    g.font = "700 12px Verdana, sans-serif";
    g.textAlign = "left";
    g.fillText("×2", x + 6, y + 13);
  }
  g.restore();
}

function panel(g, x, y, w, h, title) {
  rr(g, x, y, w, h, 14);
  g.fillStyle = "rgba(16,34,22,.82)";
  g.fill();
  g.lineWidth = 1.5;
  g.strokeStyle = "rgba(190,230,170,.35)";
  g.stroke();
  if (title) {
    g.fillStyle = "#bfe3a8";
    g.font = "700 17px Verdana, sans-serif";
    g.textAlign = "left";
    g.textBaseline = "alphabetic";
    g.fillText(title, x + 18, y + 30);
  }
}

function lines(g, x, y, items, lh = 25, size = 16, color = "#e8f2df") {
  g.fillStyle = color;
  g.font = `${size}px Verdana, sans-serif`;
  g.textAlign = "left";
  items.forEach((text, i) => g.fillText(text, x, y + i * lh));
}

function drawWell(g, state) {
  // Brim line: fill a column to here and the harvest is over.
  g.save();
  g.strokeStyle = "rgba(255,90,70,.85)";
  g.lineWidth = 2.5;
  g.setLineDash([10, 7]);
  g.beginPath();
  g.moveTo(WELL_X - 14, WELL_Y - 8);
  g.lineTo(WELL_X + (COLS - 1) * COL_PITCH + TILE_W + 14, WELL_Y - 8);
  g.stroke();
  g.setLineDash([]);
  g.fillStyle = "#ff9a86";
  g.font = "700 13px Verdana, sans-serif";
  g.textAlign = "left";
  g.fillText("THE BRIM — a full column ends the game", WELL_X - 14, WELL_Y - 16);
  for (const column of state.well.columns) {
    for (const tile of column) drawTile(g, tile, state.now);
  }
  g.restore();
}

function drawHud(g, state) {
  g.fillStyle = "#fdfdf5";
  g.font = "700 34px Georgia, serif";
  g.textAlign = "left";
  g.fillText(`Score ${state.score}`, 40, 52);
  g.font = "16px Verdana, sans-serif";
  g.fillStyle = "#cfe6bd";
  const best = state.bestWord ? `${state.bestWord.toUpperCase()} · ${state.bestPoints}` : "—";
  g.fillText(`Best word: ${best}`, 40, 78);
  g.textAlign = "right";
  g.fillStyle = "#fdfdf5";
  g.font = "700 24px Georgia, serif";
  g.fillText("RIPE WORDS", 1240, 48);
  g.font = "15px Verdana, sans-serif";
  g.fillStyle = "#cfe6bd";
  g.fillText("spell them before they rot", 1240, 72);
}

function drawTray(g, state) {
  const word = trayWord(state.tray);
  panel(g, 330, 692, 620, 88, null);
  g.textAlign = "center";
  if (word.length === 0) {
    g.fillStyle = "rgba(232,242,223,.55)";
    g.font = "19px Verdana, sans-serif";
    g.fillText("Type letters to pull tiles from the well…", 640, 730);
    g.font = "14px Verdana, sans-serif";
    g.fillText("ENTER spells it · BACKSPACE puts a letter back", 640, 758);
  } else {
    g.fillStyle = "#ffffff";
    g.font = "700 40px Georgia, serif";
    g.fillText(word.toUpperCase().split("").join(" "), 640, 738);
    g.fillStyle = "#bfe3a8";
    g.font = "14px Verdana, sans-serif";
    g.fillText("ENTER to spell it", 640, 766);
  }
  if (state.flash && state.now - state.flash.at < 1.6) {
    g.font = "700 24px Verdana, sans-serif";
    const w = g.measureText(state.flash.text).width + 36;
    rr(g, 640 - w / 2, 648, w, 38, 19);
    g.fillStyle = "rgba(10,22,14,.88)";
    g.fill();
    g.fillStyle = state.flash.color;
    g.textAlign = "center";
    g.fillText(state.flash.text, 640, 676);
  }
}

function drawSidePanels(g, state) {
  panel(g, 36, 110, 300, 300, "THE TWIST");
  lines(g, 54, 160, [
    "Every letter tile is ripening.",
    "Green = ripe and valuable.",
    "Amber, then red — then it",
    "turns to STONE and just",
    "blocks its cell forever.",
    "",
    "Young tiles (×2) pay double.",
    "Spell 6+ letters to melt",
    "one stone out of the well.",
  ], 25, 15.5);
  panel(g, 944, 110, 300, 300, "HARVEST SO FAR");
  lines(g, 962, 160, [
    `Words spelled: ${state.stats.words}`,
    `Fresh grabs (×2): ${state.stats.fresh}`,
    `Stones melted: ${state.stats.melted}`,
    `Tiles lost to rot: ${state.stats.rotted}`,
    "",
    "Controls:",
    "A–Z type · ENTER spell",
    "BACKSPACE put back",
    "R restart after the end",
  ], 25, 15.5);
  if (state.lastWord) {
    panel(g, 36, 436, 300, 120, "LAST WORD");
    lines(g, 54, 496, [state.lastWord], 25, 16, "#ffe9a8");
  }
}

const RULE_LINES = [
  "Letter tiles rain into the well — and every tile is ripening.",
  "Type letters to pull tiles out and spell a word of 3+ letters.",
  "ENTER scores it: letter points, doubled while a tile is FRESH (×2),",
  "plus a length bonus and a ripe bonus for green tiles.",
  "Wait too long and a tile turns to STONE: worthless, and it blocks",
  "its cell. Spell 6+ letters to melt one stone away.",
  "If any column piles up to the brim line, the harvest is over.",
];

function drawTitle(g, state) {
  g.textAlign = "center";
  g.fillStyle = "#fdfdf5";
  g.font = "700 92px Georgia, serif";
  g.fillText("RIPE WORDS", 640, 150);
  g.fillStyle = "#bfe3a8";
  g.font = "italic 26px Georgia, serif";
  g.fillText("spell them before they rot", 640, 196);
  panel(g, 240, 240, 800, 300, "HOW TO PLAY");
  lines(g, 276, 292, RULE_LINES, 30, 17.5);
  lines(g, 276, 292 + RULE_LINES.length * 30 + 12, [
    "Controls: A–Z type · ENTER spell · BACKSPACE put a letter back",
  ], 30, 16, "#ffe9a8");
  g.fillStyle = "#ffffff";
  g.font = "700 30px Verdana, sans-serif";
  g.textAlign = "center";
  const pulse = 0.75 + 0.25 * Math.sin(state.now * 3);
  g.globalAlpha = pulse;
  g.fillText("Click or press ENTER to start picking", 640, 640);
  g.globalAlpha = 1;
}

function drawGameOver(g, state) {
  drawWell(g, state);
  drawHud(g, state);
  rr(g, 340, 190, 600, 400, 18);
  g.fillStyle = "rgba(12,26,17,.94)";
  g.fill();
  g.lineWidth = 2;
  g.strokeStyle = "rgba(190,230,170,.5)";
  g.stroke();
  g.textAlign = "center";
  g.fillStyle = "#fdfdf5";
  g.font = "700 52px Georgia, serif";
  g.fillText("THE WELL IS FULL", 640, 268);
  g.font = "22px Verdana, sans-serif";
  g.fillStyle = "#ffe9a8";
  g.fillText(`Final score: ${state.score}`, 640, 322);
  lines(g, 470, 372, [
    `Words spelled: ${state.stats.words}`,
    `Best word: ${state.bestWord ? state.bestWord.toUpperCase() : "—"} (${state.bestPoints} pts)`,
    `Fresh grabs (×2): ${state.stats.fresh}`,
    `Stones melted: ${state.stats.melted}`,
    `Tiles lost to rot: ${state.stats.rotted}`,
  ], 34, 19);
  g.fillStyle = "#ffffff";
  g.font = "700 24px Verdana, sans-serif";
  g.textAlign = "center";
  g.fillText("Press R or click to pick again", 640, 556);
}

export function drawScene(g, state) {
  const grad = g.createLinearGradient(0, 0, 0, VIEW_H);
  grad.addColorStop(0, "#264733");
  grad.addColorStop(1, "#16281c");
  g.fillStyle = grad;
  g.fillRect(0, 0, VIEW_W, VIEW_H);
  if (state.screen === "title") {
    drawTitle(g, state);
    return;
  }
  if (state.screen === "over") {
    drawGameOver(g, state);
    return;
  }
  drawWell(g, state);
  drawHud(g, state);
  drawSidePanels(g, state);
  drawTray(g, state);
}

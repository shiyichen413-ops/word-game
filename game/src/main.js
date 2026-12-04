// main.js — Ripe Words: the state machine, the rain of letters, and the
// deterministic ?shot= scenes the screenshots are taken from.

import { createWell, spawnTile, updateWell, isBrimming, stoneCount } from "./tiles.js";
import { createTray, trayType, trayBackspace, traySubmit, trayClear } from "./input.js";
import { makeRng } from "./random.js";
import { drawScene } from "./render.js";
import { sfx } from "./audio.js";

const canvas = document.getElementById("stage");
const g = canvas.getContext("2d");
const params = new URLSearchParams(location.search);
const shot = params.get("shot");
const seed = Number(params.get("seed") || "1");

function freshState(rngSeed) {
  return {
    screen: "title",
    well: createWell(),
    tray: createTray(),
    rng: makeRng(rngSeed),
    now: 0,
    score: 0,
    bestWord: "",
    bestPoints: 0,
    stats: { words: 0, fresh: 0, melted: 0, rotted: 0 },
    lastWord: "",
    flash: null,
    spawnIn: 0,
    stonesSeen: 0,
  };
}

let state = freshState(seed * 7919 + 13);

function startGame() {
  const keepSeed = seed * 7919 + 13 + Math.floor(Math.random() * 100000);
  state = freshState(shot ? seed * 7919 + 13 : keepSeed);
  state.screen = "play";
  // A head start: the well opens with a scatter of tiles at mixed ages, so
  // there is something worth spelling from the very first second.
  for (let i = 0; i < 14; i++) {
    const tile = spawnTile(state.well, state.rng, state.now);
    if (tile) tile.bornAt = -Math.random() * 9;
  }
  settleDisplay(state);
}

function settleDisplay(s) {
  for (const column of s.well.columns) {
    for (const tile of column) tile.displayRow = tile.row;
  }
}

function setFlash(text, color) {
  state.flash = { text, color, at: state.now };
}

function submitWord() {
  const before = state.tray.tiles.length;
  const result = traySubmit(state.tray, state.well, state.now, state.rng);
  if (!result.ok) {
    if (before >= 3) {
      setFlash(`"${result.word.toUpperCase()}" is not in the orchard dictionary`, "#ff9a86");
      sfx.badWord();
    } else if (before > 0) {
      setFlash("Three letters or more — keep typing", "#ffe9a8");
    }
    return;
  }
  state.score += result.points;
  state.stats.words += 1;
  state.stats.fresh += result.freshUsed;
  if (result.melted) {
    state.stats.melted += 1;
    sfx.melt();
  }
  if (result.points > state.bestPoints) {
    state.bestPoints = result.points;
    state.bestWord = result.word;
  }
  state.lastWord =
    `${result.word.toUpperCase()}  +${result.points} pts` +
    (result.freshUsed > 0 ? `  ·  ${result.freshUsed} fresh ×2` : "") +
    (result.melted ? "  ·  stone melted!" : "");
  setFlash(
    result.word.length >= 6 ? `WORDSMITH! ${result.word.toUpperCase()} +${result.points}` : `${result.word.toUpperCase()} +${result.points}`,
    "#bfe3a8",
  );
  sfx.goodWord(result.word.length);
}

function step(dt) {
  if (state.screen !== "play") return;
  state.now += dt;
  state.spawnIn -= dt;
  const interval = Math.max(0.85, 1.55 - state.now * 0.004);
  if (state.spawnIn <= 0) {
    spawnTile(state.well, state.rng, state.now);
    state.spawnIn = interval;
  }
  updateWell(state.well, dt, state.now);
  const stones = stoneCount(state.well);
  if (stones > state.stonesSeen) {
    state.stats.rotted += stones - state.stonesSeen;
    sfx.stone();
  }
  state.stonesSeen = stones;
  if (isBrimming(state.well)) {
    trayClear(state.tray, state.well);
    state.screen = "over";
    sfx.gameOver();
  }
}

window.addEventListener("keydown", (event) => {
  if (state.screen === "title") {
    if (event.key === "Enter") startGame();
    return;
  }
  if (state.screen === "over") {
    if (event.key === "r" || event.key === "R" || event.key === "Enter") startGame();
    return;
  }
  if (/^[a-zA-Z]$/.test(event.key)) {
    if (trayType(state.tray, state.well, event.key.toLowerCase(), state.now)) sfx.take();
  } else if (event.key === "Backspace") {
    event.preventDefault();
    if (trayBackspace(state.tray, state.well)) sfx.putBack();
  } else if (event.key === "Enter") {
    submitWord();
  }
});

canvas.addEventListener("click", () => {
  if (state.screen !== "play") startGame();
});

// ---- deterministic scenes for the screenshots (?shot=start|play|end) ----

function buildPlayScene() {
  state = freshState(seed * 7919 + 13);
  state.screen = "play";
  state.now = 40;
  for (let i = 0; i < 30; i++) {
    const tile = spawnTile(state.well, state.rng, state.now);
    if (tile) tile.bornAt = state.now - (i % 9) * 2.7;
  }
  const oldest = state.well.columns.flat().sort((a, b) => a.bornAt - b.bornAt)[0];
  if (oldest) oldest.stone = true;
  settleDisplay(state);
  for (const ch of "fire") trayType(state.tray, state.well, ch, state.now);
  settleDisplay(state);
  state.score = 486;
  state.bestWord = "harvest";
  state.bestPoints = 132;
  state.stats = { words: 7, fresh: 5, melted: 1, rotted: 2 };
  state.stonesSeen = 1;
  state.lastWord = "HARVEST  +132 pts  ·  stone melted!";
  setFlash("FRESH! young tiles pay double", "#ffe9a8");
  state.flash.at = state.now - 0.4;
}

function buildEndScene() {
  state = freshState(seed * 104729 + 7);
  state.now = 180;
  for (let i = 0; i < 52; i++) {
    const tile = spawnTile(state.well, state.rng, state.now);
    if (tile) tile.bornAt = state.now - (i % 12) * 2.2;
  }
  state.well.columns.flat().slice(0, 6).forEach((t) => { t.stone = true; });
  settleDisplay(state);
  state.screen = "over";
  state.score = 1218;
  state.bestWord = "orchard";
  state.bestPoints = 168;
  state.stats = { words: 19, fresh: 14, melted: 3, rotted: 11 };
}

if (shot === "start") {
  state.screen = "title";
} else if (shot === "play") {
  buildPlayScene();
} else if (shot === "end") {
  buildEndScene();
}

let last = performance.now();
function frame(t) {
  const dt = Math.min(0.05, (t - last) / 1000);
  last = t;
  if (!shot) step(dt);
  else if (state.screen === "title") state.now = t / 1000;
  drawScene(g, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

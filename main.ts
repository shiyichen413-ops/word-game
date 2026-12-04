// Ripe Words — the hand-in program for make.fun's word game bounty.
//
// The game itself is the static site in game/ (open game/index.html in a
// browser and play; no build step, no network). This program delivers it:
// it copies game/ and screenshots/ into the output directory and writes the
// dossier the judges read, using the kit's vendored library to build it.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The caps the game harness grades against: at most four screenshots of
// 256 KiB, a game tree under 993 entries and 48 MiB, paths under 1,000
// bytes, and 160 KiB of source text in the dossier.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(target, { recursive: true });
cpSync(join(root, "game"), join(target, "game"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(target, "screenshots"), { recursive: true });
}

try {
  const dossier = buildDossier(target, caps);
  writeFileSync(join(target, "dossier.json"), dossier);
  console.log(`main.ts: dossier.json written (${dossier.length} bytes)`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: the dossier builder refused this entry: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}

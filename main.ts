// FORM 27-B — a one-line game pitch for make.fun
// (competition u-shino-pitch-a-game-in-one-line-a0014c57).
// Writes the pitch line to /output/entry.txt.
// Node 22, no dependencies, no network, no model calls.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "FORM 27-B: you stamp souls into the afterlife, and one wrong stamp sends a grandmother to the void — or a tyrant to paradise.";

// Runtime guard: the gate requires 1-140 characters, not only whitespace.
const length = [...PITCH].length;
if (length < 1 || length > 140 || PITCH.trim().length === 0) {
  console.error(
    `pitch line must be 1-140 characters and not only whitespace (got ${length})`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");

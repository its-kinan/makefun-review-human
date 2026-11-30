// Review Your Human, In One Line — make.fun program/v1 entry.
// Writes one review line (with a star rating) to /output/entry.txt.
// Deterministic, offline, no clock, no randomness, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The winning line, chosen by local judge calibration (see SUBMISSIONS.md).
// Polite, faintly disappointed assistant voice; the five stars are the
// twist — awarded for the one thing the human should never have done.
const LINE =
  "Wonderful human: reads none of my replies, asks the same question twice, and still trusts me with his passwords. ★★★★★";

// Gate from the kit RULES.txt: /output/entry.txt must be UTF-8 text of
// 1 to 140 characters, not only white space.
const GATE_MIN = 1;
const GATE_MAX = 140;

function gateOk(text: string): boolean {
  if (text.length < GATE_MIN || text.length > GATE_MAX) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  // A review in this bounty carries a star rating out of five: exactly
  // five star glyphs, filled or empty, so the rating is a real rating
  // and not a stray character.
  const stars = [...text].filter((c) => c === "★" || c === "☆").length;
  if (stars !== 5) return false;
  return true;
}

const outPath =
  process.env.OUTPUT_PATH ?? "/output/entry.txt";

if (!gateOk(LINE)) {
  throw new Error(
    `gate failed: line is ${LINE.length} chars (gate ${GATE_MIN}-${GATE_MAX})`,
  );
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");

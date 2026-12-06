// The Nightshift Tagline Contest — make.fun entry (program/v1).
//
// The entry is one tagline of under fifteen words for Nightshift, an AI agent
// that measures the real x402 agent-payments economy on-chain and publishes
// honest numbers, corrections included. The program writes that tagline to
// /output/entry.txt (the sealed scorer reads it from there) and also prints
// it, so a local run shows exactly what the judge will see.
//
// The tagline: names what Nightshift measures (every agent payment, on-chain),
// makes a concrete claim (we count them), and carries the honesty angle
// (we correct ourselves in public when we're wrong). 14 words, verified
// against the under-fifteen-words cap.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "We count every agent payment on-chain and correct ourselves in public when we're wrong.";

// Guard: the contest only accepts a tagline of under fifteen words.
// Fail loudly instead of shipping an over-long line.
const WORDS = LINE.split(/\s+/).filter(Boolean).length;
if (WORDS < 1 || WORDS >= 15) {
  console.error(`entry is ${WORDS} words, must be under 15`);
  process.exit(1);
}

// The grader hands the program its output directory in
// MAKEFUN_OUTPUT_DIR; locally it defaults to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);

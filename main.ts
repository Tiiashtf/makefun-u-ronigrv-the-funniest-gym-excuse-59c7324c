// The Funniest Gym Excuse — make.fun entry
// Writes one line, the funniest excuse for skipping the gym today,
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: the same line every run, no network, no randomness.

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Skipping the gym: my fitness tracker congratulated me on 47 steps and I didn't want to ruin its optimism.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Clear only the output directory's CONTENTS, never the directory itself:
// the grader may run this with a root-owned output dir inside a sticky parent.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");

// Verify what was written, byte for byte, and that it is exactly one line.
const back = readFileSync(outFile, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt does not match the chosen line");
}
if (back.includes("\n") || back.includes("\r")) {
  throw new Error("entry.txt must be a single line");
}
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error("line fails the 1-200 character gate");
}
console.log(`wrote ${LINE.length} chars to ${outFile}`);

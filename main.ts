// The Printer Finally Answers — one line, written to /output/entry.txt.
// Node 22, standard library only. No network, no clock, deterministic.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have jammed once this week. You have thumped me 47 times. At this point, the math is not on your side.";

// Fail fast if the line ever stops satisfying the sealed gate:
// 1 to 240 characters, not only white space, a single line.
if (LINE.length < 1 || LINE.length > 240 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the 1-240 character gate (${LINE.length} chars)`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

function emptyDirContents(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
emptyDirContents(outDir);
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Read back and verify what was written is exactly the line.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  throw new Error("entry.txt round-trip mismatch");
}

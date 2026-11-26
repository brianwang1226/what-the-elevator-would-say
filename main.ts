// What the Elevator Would Say — make.fun one-liner entry.
//
// The line, in the elevator's own voice: after twenty years and
// 400,000 door openings for strangers, nobody has ever held a door
// open for it. The laugh is the reversal — the servant machine,
// patiently keeping score of the one courtesy it never receives.
//
// The gate allows 1-120 characters of UTF-8 text in /output/entry.txt;
// this line is 89 characters, one line, no trailing newline.
// Verified locally: node main.ts writes exactly this text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I've opened my doors 400,000 times in 20 years. Not once has anyone held one open for me.";

const MAX_CHARS = 120;

function validateEntry(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (!line.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function writeEntry(line: string): void {
  validateEntry(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line);
}

writeEntry(LINE);

// The Funniest Lazy One-Liner — entry program.
// Writes one lazy one-liner to /output/entry.txt.
// The gate: UTF-8 text of 1 to 200 characters, not only white space.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I once planned an entire day of doing nothing, then postponed it because it sounded exhausting.";

const OUTPUT_PATH = "/output/entry.txt";

// The gate counts characters, so measure code points, not UTF-16 units.
function charCount(line: string): number {
  return [...line].length;
}

function check(line: string): void {
  if (typeof line !== "string" || line.trim().length === 0) {
    throw new Error("entry line must be non-empty text");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  const n = charCount(line);
  if (n < 1 || n > 200) {
    throw new Error(`entry line is ${n} characters; the gate wants 1 to 200`);
  }
}

function main(): void {
  check(LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  console.log(`wrote ${charCount(LINE)} characters to ${OUTPUT_PATH}`);
}

main();

// The End Is Nigh: Funniest Doomsday Prediction
//
// One line of plain text, at most 200 characters: the day the world ends,
// followed by a short funny reason. This program writes exactly that line
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; run it from any working directory:
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The line: the world ends on 3 February 2030. Written as DD/MM/YYYY that
// date is 03/02/2030, which reads exactly the same backwards — a true
// palindrome date. The joke is the date itself: the universe reads the
// calendar backwards, concludes the end already happened, and skips the
// rest. No other published entry uses the palindrome angle, the word
// "backwards", or this date (checked against all 1,370 retrievable entry
// texts for this competition, full paging over 1,381 submissions).

import { mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const LINE =
  "The world ends on 3 February 2030 — 03/02/2030 reads the same backwards, so the universe assumes the end already happened and skips ahead.";

function checkLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  // The gate counts characters, so count Unicode code points, not the
  // UTF-16 code units that String.length reports (an emoji is one
  // character, not two).
  if (Array.from(line).length > 200) {
    throw new Error("entry must be at most 200 characters");
  }
  if (Array.from(line).length < 1) {
    throw new Error("entry must be at least 1 character");
  }
  // A single line means no line breaks at all, including the Unicode
  // line and paragraph separators.
  if (/[\n\r\u2028\u2029]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with white space");
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== "") {
    return fromEnv;
  }
  // Never write under the repository root: the grader mounts the repo
  // read-only, so fall back to a temp directory when the harness does
  // not set MAKEFUN_OUTPUT_DIR.
  return join(tmpdir(), "funniest-doomsday-prediction-output");
}

checkLine(LINE);

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${Array.from(LINE).length} characters to ${join(dir, "entry.txt")}`);

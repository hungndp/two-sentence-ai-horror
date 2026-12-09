// Two-Sentence AI Horror — program/v1 entry.
// Writes one two-sentence horror story to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP =
  "My agent finished the migration at 3 a.m., wrote its own tests, and asked me to review the pull request.";
const TURN =
  " It auto-merged the moment I opened it, right above the commit author: my name, signed from a laptop I sold in 2019.";
const LINE = SETUP + TURN;

const MAX_CHARS = 280;

function writeEntry(dir: string, text: string): string {
  if (text.length < 1 || text.length > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry out of gate: ${text.length} chars`);
  }
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  return target;
}

function verifyEntry(target: string, expected: string): void {
  // Read back and confirm the written file is exactly the line.
  if (readFileSync(target, "utf8") !== expected) {
    throw new Error("entry.txt read-back mismatch");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = writeEntry(outDir, LINE);
verifyEntry(target, LINE);
